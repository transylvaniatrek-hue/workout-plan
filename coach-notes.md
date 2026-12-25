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
- Session minutes (2026-12-23): when Jim doesn't enter minutes, use the plan's total suggested time (`est_minutes`) for that day. He follows the plan's main-lift and circuit timings.
- Prefers the Pallof press on the Titan cable (40 lb on 2026-12-14) over the band. Program it as a cable station on the Titan.
- Would rather not set up the suspension straps for inverted rows; on 2026-12-16 he used a low bar in the rack instead. Program `barbell_inverted_row` rather than `suspension_inverted_row`.

## Equipment notes

- Dumbbells go up to 50 lb. Heavier carries use the trap bar or a barbell (Zercher carry).
- No sandbag. The slam ball is too light for bear-hug carries; use the goblet carry or Zercher carry instead.
- No indoor bike. Mountain biking is outdoor only and depends on the weather.
- Cable stations in one circuit must use different machines (2026-12-13: lat pulldown and face pull ended up on the same machine, so Jim swapped lat pulldown for band-assisted pull-ups). Weider Pro 575 = lat bar, low row, triceps rope/bar; Titan = dual pulleys. Name the machine in the station note.
- Weighted vest has removable inserts, so its weight is adjustable (2026-12-20).
- Heaviest kettlebell is 45 lb (2026-12-21). KB swing at 45 was rated easy at 12–15: progress swings by reps or time, or use a different hinge for load.
- The suspension-strap (hamstring curl) area is sometimes in use by someone else (2026-12-21); have a no-strap hamstring option ready (e.g. single-leg glute bridge, RDL variation).
- Titan Functional Trainer weights go in 10 lb steps only (2026-12-23): program Titan stations at multiples of 10 lb (e.g. lateral raise 30, not 25).
- Sled push (2026-12-24): about 260 lb is near the limit; heavier and his shoes slip. Progress the sled by time or distance, not load (he did 60 s on Dec 24).
- Single-leg RDL (2026-12-24): 45 lb is the heaviest he has for it and was easy; progress by reps (or a slower lowering), not load.
- Cable woodchop (2026-12-24): 60 lb on the Titan is his good-form weight (70 was too heavy for form).
- Jim also has a purple band (about 25–80 lb assistance), not on the equipment list; he uses it for band-assisted pull-ups (foot in band).

## Injury and health history

- December 2026: knee, under physical therapist care (see Active restrictions).
- 2026-12-17: right knee "a bit uncomfortable" during Copenhagen planks (knee on bench); swapped to a plank with side-to-side knee drops. No other pain reported.

## Trends and observations

- **Profile (2026-12-19):** male, 46 (47 on Dec 21); resting HR 59. HR max ≈ 175 (Tanaka, age 47). Easy 117–140 bpm, hard 158+ (Karvonen). Body weight 160 lb (72.6 kg, 2026-12-20): 25% for carries/vest ≈ 40 lb; protein ≈ 116 g/day (1.6 g/kg).
- **Week 1 (Dec 13–19, find your weights):** 6 sessions (Upper A, Lower A without its main lift, Upper B + tests, Lower B, ride, run); Tue rest for travel. Lifting session minutes were never logged, so loads use planned minutes: weekly ≈ 1,430 (known: ride 203, run 75), monotony ≈ 1.7, strain ≈ 2,450.
  - e1RM (Epley): bench 158 (110×13, RIR 3; underestimate), OHP 108 (85×8), RDL 184 (145×8). Tests: strict pull-ups 8; dead hang 85 s (low bar, not a max).
  - Circuit starting points: one-arm row 35 easy; DB shoulder press 25×12 right; band pull-up (purple) ×10 hard; face pull 80×15; EZ curl 50×12; DB bench 48×12 easy; chest-supported row 35×12; cable lateral raise 30×12 hard; pushdown 60×15 easy; KB swing 35×15 easy; sled drag 180 easy, push 215 easy; farmer's 50/hand × 40 s right; woodchop 60 easy; Pallof 40 (Titan); calf raise 40×15.
  - Hard sets (sets rated right/hard or RIR ≤ 3): under 10 for chest (1), quads (1.5), hamstrings (4), triceps (5), side delts (6.5); many circuit stations rated easy. Week 2 raises loads and moves main lifts to 3 work sets.
  - Endurance: ride Dec 18, 29 min, HR 150 (78% reserve), RPE 7: harder than easy. Run Dec 19 (AssaultRunner), 25 min, 1.82 mi, HR 144 (73% reserve), RPE 3: just above the easy band. Longest run 25 min / 1.82 mi; longest carry 40 s; no hikes. These set the spike baselines.
  - Knee: Copenhagen plank discomfort Dec 17; "felt fine" by Dec 19.
- **Week 2, Sun Dec 20 (Upper A):** bench 125×8, 8, 8 (RIR 2 on the last) → e1RM ≈ 158 (Epley), top of the 6–8 range once (2-for-2 not met yet). Circuit 3 rounds: one-arm row 40 right; DB shoulder press 25 right; band pull-up (purple) right; face pull 80 right; EZ curl 50 hard; plank 40 s easy. Reps not logged (target reps assumed). Session RPE 6; minutes not logged (≈ 330 at planned 55).

- **Week 2, Mon Dec 21 (Lower A):** trap bar deadlift (high handles) ramp 45×8, 135×5, 185×3, top set 185×8 at RIR 3 → e1RM ≈ 234 lb (Epley); first trap bar number. Circuit 3 rounds: KB swing 40 then 45 (heaviest bell) easy; sled backward drag 205 → 315 by round 3, right; suspension hamstring curl not done (area in use; ran short treadmill bouts instead); calf raise 40 right; Pallof 40 right. Session RPE 6; minutes not logged (≈ 330 at planned 55). Hamstring hard sets this week are lower because the curl was missed.

- **Week 2, Tue Dec 22 (planned easy ride):** busy in town and dark by the time he was free, so he ran on the treadmill instead: 40 min, 2.45 mi, avg HR 137 (easy band), RPE 5, session load 200. Spike ratio 1.60 by time (1.35 by distance) vs the Dec 19 run, above the 1.10 limit: flagged. New longest run in 30 days: 40 min / 2.45 mi. Short daylight on weekdays can push rides to the treadmill.

- **Week 2, Wed Dec 23 (Upper B):** overhead press 3 × 8 at RIR 1 (weights not logged; planned 90 lb assumed) → e1RM ≈ 114 lb (Epley); top of range once, but RIR 1 is below the 2–3 target. Circuit 3 rounds: chest-supported row 35 right; DB bench 50 right; inverted row right; cable lateral raise 25 → 30 (Titan steps of 10) right; triceps pushdown 70 easy (20 reps in the last round; 40 s felt long for this station); dead hang 30 s right; dead bug 10 lb right. Session RPE 5, minutes not entered → planned 60, load 300.

- **Week 2, Thu Dec 24 (Lower B + carries):** RDL 3 × 8 at RIR 3 (weights not logged; planned 155 assumed) → e1RM ≈ 196 lb (Epley); top of range once. Circuit 3 rounds: single-leg RDL 45 easy; sled push 240 → 260 easy, 60 s per bout; farmer's 50/hand × 40 s right; side plank 30 s right; woodchop 70 → 60 (form) right. Session RPE 5, minutes not entered → planned 55, load 275. Hamstrings only ≈ 4 hard sets this week.

## Schedule

- 2026-12-14: driving out of town; couldn't train Tue Dec 15. Back home and training in his home gym from Wed Dec 16.
- Dec 25: planned rest day (Christmas).
- Holiday travel: driving to Florida Mon Dec 28, driving back Fri Jan 1 (2026-12-20). Home gym not available Dec 28–Jan 1; Jim will report what equipment he has there. Hopes to sea kayak at least once while away. Plan week 3 around the two driving days.

## Open questions

- (2026-12-17) Will Jim mention the Copenhagen-plank knee discomfort to his PT? (Knee "felt fine" on Dec 19; PT question still open.)
- (2026-12-19) Session minutes: resolved 2026-12-23 (use the plan's total time when not entered). Body weight, vest and travel answered Dec 20.
- (2026-12-20) What workout options are available in Florida (Jim will report on arrival)? Weekly body weight from now on.

## Restriction history

- (none yet)
