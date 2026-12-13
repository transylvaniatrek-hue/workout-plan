# Plan, restriction and log formats

The reference for the AI that writes and adjusts plans. The site displays and times whatever these files say, so anything a workout needs (rounds, work time, rests, sides) must be written here. After any change, run `python tools/build_site_data.py`; it must end with `plan check: OK`.

## Files

| File | Written by | Read by |
| --- | --- | --- |
| `site/data/week.js` | Weekly planner (Saturday), nightly adjuster | Site |
| `site/data/restrictions.js` | Planner, when a restriction is reported | Site, planner, check script |
| `coach-notes.md` | Planner | Planner |
| `changelog.md` | Planner: appends each night's and each week's change table | Planner |
| `site/data/messages.js` | Planner: short messages and questions for Jim | Site ("From your coach" card) |
| `block-plan.md` | Weekly planner | Planner |
| `history/weeks/<start date>.js` | Weekly planner, before replacing `week.js` | Planner |
| Google Sheet "Workout log" | Site, automatically, through the Apps Script in `google-apps-script/` | Planner (Google Sheets connector) |
| `exercise_library.csv` → `site/data/exercises.js` | Edited by hand, then rebuilt by the check script | Site, planner |
| Exported log (JSON) | Site, from the ⋯ menu (backup only) | Planner, if given one |

The `.js` data files hold one JSON value after `window.WO_DATA.<name> =` and end with `;`. Keep them valid JSON: double quotes, no trailing commas, no comments inside the value.

## Week file

```json
{
  "id": "2026-W51", "start": "2026-12-13", "end": "2026-12-19",
  "block": 1, "week_in_block": 1,
  "title": "Week 1 · Find your weights",
  "purpose": "One or two sentences on what this week is for.",
  "days": [ { "date": "2026-12-13", "title": "Upper A", "focus": "...", "est_minutes": 55, "blocks": [ ... ] } ]
}
```

Weights are in lb. `"weight": null` means "find it" (shown as *find*). Leave `weight` out entirely for bodyweight stations.

**Keep on-screen text short.** The site is read on a phone mid-workout.
- Exercise and station `note`: about 10 words or fewer, as a cue or instruction ("Stop at the first shoulder pinch", "Weight is per hand").
- Block `note`: 2 short sentences at most.
- Day `focus`: one short phrase.
- Reasons, calculations and where a number came from go in the change table and `changelog.md`, never in notes.

## Block types

### warmup / mobility
Warm-ups are about 4–5 minutes and specific to the session: light movement for the joints and muscles about to be used, then the ramp-up sets of the first lift. Do not add cool-down blocks. Use `mobility` only for optional rest-day work.
```json
{ "type": "warmup", "title": "Warm-up", "items": [ { "exercise": "cat_cow", "dose": "6 slow reps" } ] }
```

### test
```json
{ "type": "test", "title": "Baseline tests", "note": "Rest 3 min between tests.",
  "items": [ { "exercise": "pull_up", "measure": "Max strict reps", "unit": "reps" } ] }
```

### strength (straight sets, full rest, manual check-off with an automatic rest timer)
Either a ramp written set by set:
```json
{ "type": "strength", "title": "Main lift", "exercise": "bench_press", "rest_sec": 150, "note": "...",
  "sets": [ { "label": "Warm-up", "reps": "10", "weight": 45 },
            { "label": "Top set", "reps": "5–8", "weight": null, "rir": "2–3", "key": true } ] }
```
or uniform sets: `"sets": 3, "reps": "5", "weight": 185, "rir": "2"`. The `key` set is the one whose RIR is logged.

### circuit (run by the full-screen timer)

| Field | Where | Default | Meaning |
| --- | --- | --- | --- |
| `rounds` | block | 3 | Number of rounds (or sets per station in `stations` order) |
| `work_sec` | block | 40 | Work time for stations without their own time |
| `transition_sec` | block | 0 | Rest between stations (0 = none) |
| `round_rest_sec` | block | 0 | Rest between rounds |
| `ready_sec` | block | 10 | Get-ready countdown before the first station |
| `order` | block | `"circuit"` | `"circuit"`: rotate through all stations each round. `"stations"`: all rounds of station 1, then station 2, and so on (timed straight sets) |
| `set_rest_sec` | block | `round_rest_sec` | In `stations` order: rest between sets of the same station |
| `exercise` | station | required | Exercise id from the library |
| `reps` | station | | Rep target shown during work, e.g. `"10–12"` |
| `time_sec` | station | | Timed station (plank, carry); also its work time |
| `work_sec` | station | block `work_sec` | Work time for this rep-based station |
| `weight` | station | | lb, or `null` = find it; omit for bodyweight |
| `sides` | station | 1 | Number of sides; each side gets the full work time |
| `per_side` | station | | Shorthand for `"sides": 2` |
| `side_labels` | station | "side 1 of 2"… | e.g. `["Left", "Right"]`; must match `sides` |
| `switch_sec` | station | 0 | Rest while switching sides |
| `rounds` | station | block `rounds` | Do this station only in the first N rounds |
| `rest_after_sec` | station | | Overrides the rest after this station (transition or round rest) |
| `note` | station | | Short cue shown on the card and timer |

Example: four rounds, the carry only in rounds 1–2, a long rest after the heavy first station.
```json
{ "type": "circuit", "title": "Circuit", "rounds": 4, "work_sec": 45, "transition_sec": 20, "round_rest_sec": 90,
  "stations": [
    { "exercise": "trap_bar_deadlift", "reps": "6", "weight": 225, "rest_after_sec": 60 },
    { "exercise": "suitcase_carry", "time_sec": 40, "weight": 50, "sides": 2, "side_labels": ["Left", "Right"], "switch_sec": 5, "rounds": 2 },
    { "exercise": "push_up", "reps": "12–15" },
    { "exercise": "dead_bug", "reps": "8", "per_side": true }
  ] }
```
Each station must use its own equipment so nothing is reloaded between rounds (see guidelines).

### cardio
```json
{ "type": "cardio", "title": "Ride", "exercise": "mtb_endurance_ride", "duration_min": 50,
  "intensity": "Easy: mostly conversational", "note": "...",
  "alternative": { "exercise": "treadmill_easy_run", "duration_min": 30, "when": "Rain or wet trails" } }
```

### rest
```json
{ "type": "rest", "note": "Full rest day." }
```

## Restrictions file

```json
{ "id": "pt-knee-2026-12", "title": "No deep knee bends", "source": "Physical therapist",
  "start": "2026-12-12", "end": "2027-01-01", "summary": "...", "show_banner": true,
  "rules": [
    { "action": "exclude", "where": { "deep_knee_flexion": ["yes"] } },
    { "action": "caution", "tag": "Caution", "where": { "deep_knee_flexion": ["partial"] }, "note": "..." },
    { "action": "caution", "tag": "Solo", "exercises": ["bench_press"], "note": "..." }
  ] }
```
- `where` matches any column of `exercise_library.csv`; `exercises` matches ids.
- `exclude`: never program it while active (the check script fails if you do). `caution`: allowed; follow the note.
- Standing rules use `"end": "9999-12-31"` and usually `"show_banner": false`.
- Never delete an entry; expired ones simply stop applying.

## Messages file

```json
[ { "id": "2026-12-14-shoulder", "date": "2026-12-14", "text": "Under about 60 words. Ask Jim to answer in his next session's Notes." } ]
```
Newest first; ids unique. The site shows messages from the last 7 days until Jim taps "Got it".

## Day log (what the planner reads)

Each row of the Google Sheet holds one day; its `log_json` column is the day log below. (The ⋯ menu export wraps the same day logs as `{ "exported_at", "week", "logs": [ ... ] }`.) Each day:

```json
{
  "date": "2026-12-13",
  "blocks": {
    "0": { "done": { "0": true } },                                   // warm-up / mobility items
    "1": { "sets": [ { "w": 95, "r": 8, "done": true } ], "rir": "2" }, // strength
    "2": { "round": 2, "st": [ { "rounds": [ { "w": 40, "r": 12, "done": true } ], "feel": "right" } ] }, // circuit: per station, per round
    "3": { "minutes": 30, "miles": 2.4, "hr": 138, "done": true, "alt": false },         // cardio
    "4": { "results": { "0": 9, "1": 75 } }                           // tests, by item
  },
  "session": { "rpe": 7, "minutes": 58, "note": "Left knee fine.", "saved": true, "saved_at": "..." },
  "skip": { "reason": "Rescue call", "note": "", "at": "..." },
  "activities": [ { "type": "Rescue call", "minutes": 150, "rpe": 7, "load_lb": 45, "miles": 3.1, "climb_ft": 900, "note": "Litter carry-out" } ]
}
```
Block keys are the block's position in that day's `blocks` list (0-based). `r` empty means the target reps were assumed when the timer marked the station done.

`feel` is Jim's rating of each circuit exercise after the circuit: `"easy"` = about 4+ reps left (treat as RIR 4+), `"right"` = 1–3 left (RIR 1–3), `"hard"` = 0 left or missed reps (RIR 0). Use it like RIR for circuit stations: easy on the planned reps means the weight can go up; hard means hold or reduce.

How to use it:
- **session** → session load = `rpe × minutes`.
- **feel** on circuit stations → effort for progression decisions (see above).
- **skip** without activities → the session was missed; reschedule within the week if the weekly structure rules allow, otherwise drop it.
- **activities** → add `rpe × minutes` to session load. Rescue calls and hikes with `load_lb` or `climb_ft` count toward the load-carriage and endurance totals and the spike ratio. A hard rescue call counts as a hard session for the 48–72 h recovery rules, including grip recovery after long carries.
- Notes mentioning pain, a PT or doctor instruction, or equipment problems → update `coach-notes.md`, and `restrictions.js` if needed.
