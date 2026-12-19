# Coach notes

The planner's running memory. Read this before every review, and update it after. Keep it short: facts that should change how workouts are designed. Machine-readable restrictions live in `site/data/restrictions.js`; this file explains them in plain words.

## Active restrictions

| Restriction | Source | Start | End (inclusive) | How to apply |
| --- | --- | --- | --- | --- |
| No deep knee bends | Physical therapist | 2026-12-12 | 2027-01-01 | Exclude exercises with `deep_knee_flexion` = yes. Exercises marked partial are allowed with knee bend kept shallower than about 90°. PT has cleared mountain biking (Jim, 2026-12-16). |
| No Copenhagen planks | Jim (session note) | 2026-12-18 | 2027-01-01 (review with knee restriction) | Right knee uncomfortable with the pressure angle of the knee-on-bench Copenhagen plank (2026-12-17). Exclude `copenhagen_plank`; cover adductors/lateral core with side planks, suitcase carries or lateral lunges (partial, shallow). |

When a restriction ends, move it to the history section below with a one-line outcome. Do not reintroduce restricted exercises at full load right away: return to them at reduced load or depth for the first week.

## Preferences

- Trains alone with no spotter. Comfortable with heavy weights, but no max attempts on bench press or squats; stop with 2+ reps in reserve and use the safety arms (standing "Training alone" rule).

- Prefers circuit training: set up every station first, then rotate through them for a set number of rounds. Each station in a circuit should use its own equipment, so nothing has to be reloaded between rounds.
- Wants sessions compact and easy to follow on a phone: exercise, suggested weight, reps.
- No cool-downs. Warm-ups short (about 4–5 min) and specific to the session.
- Likes the full-screen circuit timer. Set rounds, work and rest times, and sides per workout in the plan file.
- Rescue calls can replace or cancel a session; these show up in the log as other activities or skipped days.
- Doesn't want cable pull-throughs again (2026-12-14); excluded by the standing "jim-dislikes" restriction. Use kb_swing or hip_thrust instead.
- Prefers the Pallof press on the Titan cable (40 lb on 2026-12-14) over the band. Program it as a cable station on the Titan.
- Would rather not set up the suspension straps for inverted rows; on 2026-12-16 he used a low bar in the rack instead. Program `barbell_inverted_row` rather than `suspension_inverted_row`.

## Equipment notes

- Dumbbells go up to 50 lb. Heavier carries use the trap bar or a barbell (Zercher carry).
- No sandbag. The slam ball is too light for bear-hug carries; use the goblet carry or Zercher carry instead.
- No indoor bike. Mountain biking is outdoor only and depends on the weather.
- Cable stations in one circuit must use different machines (2026-12-13: lat pulldown and face pull ended up on the same machine, so Jim swapped lat pulldown for band-assisted pull-ups). Weider Pro 575 = lat bar, low row, triceps rope/bar; Titan = dual pulleys. Name the machine in the station note.
- Jim also has a purple band (about 25–80 lb assistance), not on the equipment list; he uses it for band-assisted pull-ups (foot in band).

## Injury and health history

- December 2026: knee, under physical therapist care (see Active restrictions).
- 2026-12-17: right knee "a bit uncomfortable" during Copenhagen planks (knee on bench); swapped to a plank with side-to-side knee drops. No other pain reported.

## Trends and observations

- Program started 2026-12-13. Week 1 finds working weights; no trends yet.
- 2026-12-13 Upper A (RPE 7, minutes not logged): bench 95×5, 110×3, top set 110×13 at RIR 3 (well past the 5–8 target; e1RM ≈ 158 lb Epley, likely an underestimate). Circuit, 3 rounds: one-arm DB row 35×12 easy; DB shoulder press 25×12 right; band-assisted pull-up (purple band) ×10 hard; face pull 80×15 right; EZ-bar curl 50×12 right; plank 30 s easy.
- 2026-12-14 Lower A (RPE 4, minutes not logged): short on time before driving out of town, so skipped the RDL main lift (RDL weight still unknown). Circuit, 3 rounds: KB swing 35×15 easy; cable pull-through done, unrated (disliked); sled backward drag 180 lb × 30 s easy; suspension hamstring curl ×12 easy; single-leg calf raise 40×15 right; Pallof press 40 lb (Titan) ×10 right. No pain reported. Starting points for week 2: KB swing heavier than 35, sled drag above 180, hamstring curl harder variation or more reps.
- 2026-12-16 Upper B + tests (RPE 6, minutes not logged; log row still "started", not saved): strict pull-ups 8; dead hang 85 s (not a true max: bored, low bar forced legs up). Overhead press 45×10, 65×5, 85×3, top set 85×8 at RIR 3 → e1RM ≈ 108 lb (Epley). Circuit, 3 rounds: chest-supported DB row 35×12 right; DB bench 48×12 easy; inverted row (barbell, not straps) ×10 right; cable lateral raise 30×12 hard; triceps pushdown 60×15 easy; dead bug ×10 easy holding 5 lb per hand (felt 10 lb was possible). Starting points for week 2: DB bench and pushdown heavier, lateral raise hold or lighter, dead bug with 10 lb; retest dead hang on a higher bar.
- 2026-12-17 Lower B + carries (RPE 5, minutes not logged): RDL 65×10, 95×6, 145×4, top set 145×8 at RIR 3 → e1RM ≈ 184 lb (Epley). Circuit, 3 rounds: single-leg RDL 45 right; sled push 215 lb, about 60 s (started early because the rest felt too long) easy; farmer's carry 50 lb per hand × 40 s right (heaviest dumbbells he has); side plank 30 s right; cable woodchop 60 easy; Copenhagen plank replaced by plank with knee drops (knee discomfort). Starting points for week 2: RDL top set heavier; sled push heavier with shorter rests; farmer's carry progresses by time, or trap bar for more load.
- 2026-12-18 Easy ride (planned 50 min easy): mountain bike, Grassy Road and Thrift Cove trails (Pisgah), 2.83 mi, 501 ft climb, 29 min moving, 5.9 mph, average HR 150, session RPE 7 → session load ≈ 203. Shorter and harder than planned (RPE 7 is not easy). First endurance session of the program. No knee comment. HR zones can't be set yet: age and resting HR unknown.

## Schedule

- 2026-12-14: driving out of town; couldn't train Tue Dec 15. Back home and training in his home gym from Wed Dec 16.

## Open questions

- (2026-12-17) Did the right knee feel normal after the session, and will Jim mention the Copenhagen discomfort to his PT? (Not answered in the Dec 18 note; asked again.)
- (2026-12-18) Jim's age and resting heart rate, to set easy and hard heart-rate bands (Tanaka and Karvonen formulas).

## Restriction history

- (none yet)
