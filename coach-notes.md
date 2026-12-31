# Coach notes

The planner's running memory. Read this before every review, and update it after. Keep it short: facts that should change how workouts are designed. Machine-readable restrictions live in `site/data/restrictions.js`; this file explains them in plain words.

## Active restrictions

| Restriction | Source | Start | End (inclusive) | How to apply |
| --- | --- | --- | --- | --- |
| No deep knee bends | Physical therapist | 2026-12-12 | Open-ended (Jim, 2026-12-29: "consider my knee needing to be cared for until I tell you otherwise"); stored end 2027-02-28 is a review date only: ask Jim before it lapses. Was Jan 20 (Dec 27 note). | Exclude exercises with `deep_knee_flexion` = yes. Exercises marked partial are allowed with knee bend kept shallower than about 90°. PT has cleared mountain biking (Jim, 2026-12-16). |
| No Copenhagen planks | Jim (session note) | 2026-12-18 | Open-ended with the knee restriction (review 2027-02-28) | Right knee uncomfortable with the pressure angle of the knee-on-bench Copenhagen plank (2026-12-17). Exclude `copenhagen_plank`; cover adductors/lateral core with side planks, suitcase carries or lateral lunges (partial, shallow). |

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

- December 2026: knee, under physical therapist care (see Active restrictions). 2026-12-27: Jim will keep following the PT guidelines until Jan 20, 2027, so knee-flexion work stays limited (no deep bends; partial under ~90°) through then.
- 2026-12-29: Jim: treat the knee as needing care until he says otherwise. Restrictions are now open-ended; the week 4 knee-flexion reintroduction in the block plan is on hold. Keep partial-flexion work shallow and limited.
- 2026-12-30: no knee pain; the open-ended limit is caution (Jim: "best to be cautious").
- 2026-12-17: right knee "a bit uncomfortable" during Copenhagen planks (knee on bench); swapped to a plank with side-to-side knee drops. No other pain reported.

## Trends and observations

- **Profile (2026-12-19):** male, 46 (47 on Dec 21); resting HR 59. HR max ≈ 175 (Tanaka, age 47). Easy 117–140 bpm, hard 158+ (Karvonen). Body weight 165 lb (74.8 kg, 2026-12-27; was 160 on Dec 20): 25% for carries/vest ≈ 41 lb; protein ≈ 120 g/day (1.6 g/kg).
- **Week 1 (Dec 13–19, find your weights), summary:** 6 sessions; e1RM bench 158, OHP 108, RDL 184; pull-ups 8, dead hang 85 s (low bar). Week load ≈ 1,430, monotony ≈ 1.7. Chest, quads, hamstrings, triceps and side delts were under 10 hard sets. Ride Dec 18 (HR 150) and run Dec 19 (HR 144) were a little above easy.
- **Week 2 (Dec 20–26, build):** all 6 planned sessions done (Tue ride became a 40 min treadmill run; Fri Christmas rest). Reps mostly not logged in circuits (targets assumed); lifting minutes not entered (plan totals used).
  - e1RM (Epley): bench 158 (125×8×3, RIR 2), trap bar 234 (185×8, RIR 3; first number), OHP 114 (90×8×3, RIR 1: below target RIR), RDL 196 (155×8×3, RIR 3). Each main lift hit the top of 6–8 once (2-for-2 not met yet).
  - Load: 330 / 330 / 200 / 300 / 275 / 0 / 225 → week ≈ 1,660, monotony ≈ 2.21, strain ≈ 3,670 (up from 1,430 / 1.7 / 2,450).
  - Hard sets: upper back 18, abs 13.5, triceps 12, lats 12, front delts 10.5, obliques 10.5, glutes 10, biceps 9, grip 8, rear and side delts 7.5, chest 6, quads 5.5, calves 4.5, hamstrings 4. Still low: hamstrings, quads, chest, calves.
  - Endurance: Dec 22 run 40 min / 2.45 mi, HR 137 (spike 1.60, flagged); Dec 26 run 25 min / 1.84 mi, HR 120, RPE 5, then first vest walk 15 min / 0.7 mi with 20 lb (12.5% of body weight), outdoors, HR 91; Jim said he could easily carry more. Two comfortable easy runs (Dec 22, Dec 26) → run time can grow. 30-day longest: run 40 min / 2.45 mi; vest walk 15 min / 0.7 mi at 20 lb; carry 40 s.
  - Easy circuit stations still at Jim's ceiling: KB swing 45, single-leg RDL 45, sled push 260 (progress by reps or time).
- **Week 3 (Dec 27 – Jan 2, travel):** Sun Dec 27 bench 125 × 10, 8, 11 at RIR 2 → 2-for-2 met (next bench 130); e1RM ≈ 171. One-arm row 40 and sled drag 315 rated easy. Saved Dec 28: RPE 5, minutes not entered → 55 → load 275. Mon Dec 28 rest (driving), no row, as planned. Tue Dec 29: travel circuit A not done; boogie boarding in the waves ~60 min instead (Jim, Dec 30: effort about 4 → load 240). Wed Dec 30: easy run 31 min / 2.56 mi (12:06/mi, faster than Dec 26's 13:35), avg HR 142 (just above the 140 easy cap), RPE 5 → load 155. Week so far ≈ 670. Jim plans to kayak Thu Dec 31 and may still do circuit B.

## Schedule

- 2026-12-14: driving out of town; couldn't train Tue Dec 15. Back home and training in his home gym from Wed Dec 16.
- Dec 25: planned rest day (Christmas).
- Holiday travel: driving to Florida Mon Dec 28, driving back Fri Jan 1 (2026-12-20). Home gym not available Dec 28–Jan 1; Jim will report what equipment he has there. Hopes to sea kayak at least once while away. Week 3 plan: Mon Dec 28 and Fri Jan 1 are rest days (driving); Tue–Thu bodyweight circuits and an easy run in Florida.

## Open questions

- (2026-12-17) Will Jim mention the Copenhagen-plank knee discomfort to his PT? (Knee "felt fine" on Dec 19; PT question still open.)
- (2026-12-19) Session minutes: resolved 2026-12-23 (use the plan's total time when not entered). Body weight, vest and travel answered Dec 20.
- (2026-12-20) What workout options are available in Florida (Jim will report on arrival)? Week 3 travel days are bodyweight-only until he does.
- (2026-12-26) Body weight: answered Dec 27 (165 lb). Knee restriction: extended to Jan 20 (Dec 27 note); still unknown whether that date is the PT's or Jim's own.
- (2026-12-28) Is Jan 20 the PT's date? Superseded 2026-12-29: knee care is open-ended until Jim says otherwise.
- (2026-12-29) How hard was the Dec 29 boogie boarding (0–10)? Is the knee bothering him, or is the open-ended limit just caution? Answered Dec 30: about 4; no knee pain, just caution.

## Restriction history

- (none yet)
