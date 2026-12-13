# Training best practices: strength, circuits, endurance and progression

Dec 12, 2026 · @Jim

## Purpose

This is the rule set for an AI tool that reviews one person's logged workouts and designs or adjusts the next ones. It holds only rules, defaults and formulas. Background research is in Doc and is not needed for this task.

**Goals, in priority order**

1. Increase muscle mass.
2. Perform as a mountain rescue squad member: trail-running endurance (steep climbs and descents), longer heavy carries (one rail of a Stokes basket), and strength for sudden hard efforts (lifting, pulling, stabilizing awkward loads).

**Order of precedence:** medical or physical therapist advice, then the safety limits below, then this person's logged data, then the defaults in this guide.

## Athlete profile and logistics

- **Location:** Brevard, North Carolina (about 35.23° N, 82.73° W). Training happens in a home gym. Use only equipment listed in `rescue_workout_equipment.csv`.
- **Exercise choices:** choose exercises from `exercise_library.csv`. Use its `primary_muscles` and `secondary_muscles` columns to count weekly hard sets: by a common convention, a set counts as 1 for each primary muscle and 0.5 for each secondary muscle. Use its `deep_knee_flexion` (yes, partial or no), `impact` (none, low or high) and `spinal_load` (low, moderate or high) columns to respect restrictions in the coach notes, and its `substitutes` column when an exercise has to be swapped. Count only rows marked `counts_toward_hard_sets` = yes toward weekly hard sets; runs, rides, mobility and warm-up drills are tracked by session load instead.
- **Core training:** include direct core work in at least 2–3 sessions per week. Across the week, cover anti-extension (planks, rollouts), anti-rotation (Pallof press), anti-lateral flexion (side planks, suitcase carries), and flexion or rotation (leg raises, chops). Loaded carries count toward core work. Put core work after the main lifts, because a fatigued trunk makes heavy squats and deadlifts harder to brace. Default: 2–3 sets of 8–15 reps or 20–45 s holds at 1–3 RIR. Progress by time or reps first, then by a harder variation (longer lever, less stability), then by load.
- **Run-only and ride-only days:** a session can be just a run or just a mountain bike ride. These count as endurance sessions and follow the intensity split, the cap on hard sessions and the spike-ratio limit.
  - **Running** can be indoors on the AssaultRunner (curved and manual, with no motor) or outdoors on trail. On the AssaultRunner, a given pace takes more effort than on a motorized treadmill, so prescribe by time, heart rate or RPE, not by pace.
  - **Biking** is mountain biking only, and only outdoors; there is no indoor bike. It counts as lower-impact aerobic volume, but technical climbs can push heart rate high, so label each ride easy or hard by its target heart rate.
- **Weather:** check the National Weather Service forecast for Brevard (forecast.weather.gov or api.weather.gov) when planning the week, and again each night for any outdoor session the next day.
  - Do not schedule mountain biking on a day with a 60% or higher chance of rain or about 0.25 in. or more of forecast rain, or on the day after about 0.5 in. or more of rain. Wet trails ride poorly and are damaged by riding.
  - Move any outdoor session indoors (treadmill or sled) when thunderstorms or icy conditions are forecast.
  - When a ride is rained out, move it to another dry day if the weekly structure rules still hold. Otherwise replace it with a treadmill or sled session of the same duration and intensity. Log the swap and the reason.
  - These rain thresholds are planning defaults set by Jim, not research findings. Adjust them if they don't match local trail conditions.

## Planning levels

Plan at three levels. Each level works inside the one above it.

1. **Block (about a month, 4–6 weeks).** Written at the start of each block and checked each week. It sets the block's focus, targets for key measures (see Next target in Formulas), which weeks build, and when the deload and fitness-test week happen. Each block ends with a deload week that includes the fitness tests.
2. **Week.** Weeks run Sunday through Saturday. The full week is planned on Saturday evening within the block plan and the weekly structure rules, with a short statement of what the week is meant to achieve.
3. **Day.** Each evening, after that day's report, adjust only the remaining days of the week. Keep the week's purpose intact, and if a session was missed, reshuffle so the weekly minimums are still met where possible.

**Program start:** Sunday, December 13, 2026. Block 1 runs five weeks, December 13, 2026 to January 16, 2027: week 1 finds working weights, weeks 2–4 build, and week 5 is a deload with fitness tests. Plan around holidays when the coach notes mention them.

**Find-your-weights week (week 1).**

- For each main lift, work up over 3–5 progressively heavier sets to one top set of 5–8 reps at about 2–3 RIR. Stop earlier if form changes. Log weight, reps and RIR.
- Calculate e1RM from the top set (Epley) and set week 2 weights with the target-weight formula.
- For accessory and dumbbell work, find a weight that allows 10–12 reps at 2–3 RIR.
- Include one easy 20–30 min run to establish easy-effort heart rate, plus baseline strict pull-ups and dead hang.
- Keep total volume moderate (about 6–8 hard sets per muscle group) because soreness is likely in the first week.

## How to use this guide

**Expected log inputs**

- Per lift: exercise, sets × reps × weight, reps in reserve (RIR) on the last set.
- Per circuit exercise: weight and reps per round, plus an Easy / Right / Hard rating after the circuit (Easy ≈ 4+ RIR, Right ≈ 1–3 RIR, Hard ≈ 0 RIR or missed reps).
- Per session: date, length in minutes, session RPE (0–10).
- Per run, hike or carry: distance, duration, climb, load carried, average heart rate.
- Notes: pain, sleep, illness, missed sessions.
- Weekly body weight; fitness test results every 4–6 weeks.

**Steps for each review**

1. Read the coach notes. Remove restrictions whose end date has passed, and apply the active ones before anything else.
2. Calculate e1RM, weekly hard sets, session load and spike ratio (see Formulas).
3. Apply the progression rules to each exercise and each endurance or carry session.
4. Check the deload triggers and safety limits.
5. Check the Brevard forecast for days with outdoor sessions (see Athlete profile and logistics).
6. Build the next sessions within the block plan and the weekly structure rules, choosing exercises from `exercise_library.csv`.
7. State each change and the rule that caused it, and add the change table to the top of `changelog.md`. Change one variable per exercise at a time. Keep on-screen notes short (see `PLAN_FORMAT.md`).

## Training defaults

| Use | Load | Reps | Sets | Rest | RIR |
| --- | --- | --- | --- | --- | --- |
| Strength (main compound lifts) | 80%+ of e1RM | 3–8 | 2–3 per exercise | 3–5 min | 2–3 |
| Muscle size | 30–85% of e1RM | 6–15 | 10+ hard sets per muscle group per week | 1–2 min | 1–3 |
| Power | 30–70% of e1RM, moved fast | 3–6 | 24 total reps or fewer | 2–3 min | 3+ |
| Muscular endurance | Light to moderate | 15+ | 2–4 | 90 s or less | 1–3 |
| Circuits | Under 60% e1RM for conditioning; 60–80% to keep strength | 40–50 s work | 3–4 rounds | 10–30 s between stations (30 s+ for heavier loads) | 2–3 |

- Train each major muscle group at least twice a week.
- Put the heaviest compound lift first in the session. In circuits, alternate body regions.

## Endurance and carry defaults

| Type | Default |
| --- | --- |
| Intensity split | 75–80% easy (50–70% heart-rate reserve), 15–20% hard (85%+) |
| Hard endurance sessions | 2 per week maximum |
| Conditioning sessions | 3+ per week to build fitness; 2–3 to maintain |
| Heavy short carries | 20–60 s per bout |
| Long carries | 2–10 min per bout |
| Carry styles to rotate | Two-handed (farmer's), one-handed (suitcase), bear-hug or front-loaded |
| Grip endurance work | 1–2 times per week (intermittent dead hangs or long holds) |
| Specific load-carriage session (pack, vest, stretcher-style carry) | Once every 7–14 days |

## Weekly structure rules

- Lift before endurance work in the same session, or separate them by several hours.
- Put hard runs and heavy leg sessions on different days.
- Use lower-impact cardio (stairs, cycling, incline walking, sled) for part of the aerobic volume.
- Leave 48–72 hours after a long, hard carry before the next grip-heavy session, climbing day or carry test.
- Leave at least one rest day between hard sessions for the same muscles.
- Keep two lifting sessions per muscle group per week as the floor, even in high-mileage weeks.
- Include direct core work in at least 2–3 sessions per week.
- A day can be a run-only or ride-only session. Schedule rides only on days that pass the weather check.

## Session format

Jim prefers circuits: every station is set up before starting, then he rotates through them for a set number of rounds. The research supports circuits for building strength, muscle and aerobic fitness together, but they are not the best format for maximal strength on their own, and short rests limit how heavy he can lift. So the default lifting session is a hybrid:

1. **Warm-up** (about 4–5 min), specific to the session (see Warm-up rules).
2. **Main lift:** the heaviest compound lift of the day, done first as straight sets with full rest (2–5 min), outside the circuit.
3. **Circuit:** 4–6 stations that alternate body regions (lower, push, pull, carry, core), 3–4 rounds. Use 30 s or more between stations when loads are 60–80% of e1RM; 10–30 s only for conditioning-focused circuits. Rest 1–2 min between rounds.

Rules for building circuits:

- Each station uses its own equipment, so nothing has to be reloaded between rounds. The main lift's equipment can be reused in the circuit at a new load.
- Put the heaviest or most technical station first in the circuit.
- Deload and conditioning days may be circuit-only.

## Warm-up rules

- Keep warm-ups short (about 4–5 min) and specific: light movement for the joints and muscles the session uses, then the ramp-up sets of the first heavy lift. Ramp-up sets count as the main warm-up; heavy, dynamic warm-up sets improve strength and power.
- Before runs, rides and intervals, use the first 3–10 minutes of the session itself at an easy effort as the warm-up.
- No cool-downs. Active cool-downs do not reduce soreness, speed recovery or prevent injuries in most studies, so the time goes to training instead. Mobility work, if any, is optional on rest days.
- Evidence: warm-ups improve performance in most studies and are not harmful; their injury-prevention effect is small and uncertain (about 16% fewer injuries in one meta-analysis, mostly team sports). See the sources file.

## Restrictions and coach notes

- Restrictions (PT, doctor, injury, equipment, schedule) are stored in `site/data/restrictions.js`, each with a start date, an end date and rules. A rule matches exercises by library column (for example `deep_knee_flexion` = yes) or by exercise id, and either excludes them or allows them with a caution note.
- When a report or note mentions a new restriction, add an entry with its dates and rules, and record it in plain words in `coach-notes.md`. If no end date is given, ask in the next plan's notes and keep it active until confirmed.
- Never delete a restriction. Once its end date passes it stops applying; move it to the history section of `coach-notes.md`, and bring restricted exercises back at reduced load or depth for the first week.
- After writing or changing a plan, run `python tools/build_site_data.py`. It must report "plan check: OK" (every exercise exists and none breaks an active restriction).

## Timer and plan format

The site runs every circuit with a full-screen timer, using only what the plan file says: rounds, work time, rests, sides, side labels, side-switch time, per-station rounds and rest overrides, or timed straight sets. Choose these per workout to fit the goal (for example longer work and rests for heavier circuits), and write them into the plan. The field reference is `PLAN_FORMAT.md`.

## Missed sessions and unplanned activity

- The log can mark a day as **skipped** (with a reason) and can hold **other activities**, such as rescue calls, hikes or physical work, with minutes, effort, load carried, miles and climb.
- Count other activities in session load (effort × minutes). A rescue call with a carry-out counts toward load-carriage and endurance totals and the spike ratio, and a hard one counts as a hard session for the recovery rules (including 48–72 h before the next grip-heavy session after a long carry).
- When a session is skipped, the nightly adjuster reshuffles the rest of the week to keep the weekly minimums where the structure rules allow; otherwise it drops the lowest-priority work. Do not cram missed volume into one day.

## Progression rules

| Condition in the log | Action |
| --- | --- |
| Reps within the target range | Keep the weight; aim for 1 more rep next session |
| Top of the rep range passed in 2 sessions in a row (2-for-2 rule) | Increase load (see increments) and restart at the bottom of the range |
| Reps fall in 2 sessions in a row, or form breaks down | Hold the weight; check sleep, calories, protein and session load |
| Next available dumbbell is a 10%+ jump | Move up anyway, start at the bottom of the range |
| Endurance or carry session completed comfortably 2 times | Add time or distance first; add load only after that |
| Weekly hard sets below 10 for a muscle group | Add 1–2 sets per week until reaching 10+ |

**Load increments**

| Exercise type | Increase |
| --- | --- |
| Big lower-body lifts | 5–10 lb (5–10%) |
| Big upper-body lifts | 5 lb (2–5%) |
| Dumbbell and isolation work | Next dumbbell up |
| Carries and sled | 5–10 lb per hand, or one plate |
| Weighted vest or pack | 5–10 lb every few weeks, after time or distance has progressed |

## Deload and recovery rules

- Schedule a deload week every 4–6 weeks.
- Take one early when: lifts stall or drop for 2+ sessions, a key measure stalls 2–3 weeks, joints ache, sleep or motivation drops, or a test or big event is coming.
- During a deload, apply one or more: cut sets or training days by about half, add 2–3 RIR, keep loads but cut volume, shorten sessions.

## Safety limits

- Spike ratio for any run, hike or carry: 1.10 or below (see Formulas).
- Pain logged during or after a session: reduce load or volume for that movement and flag it.
- Carried loads above about 25% of body weight: increase gradually and keep the spike limit.
- Never change more than one variable per exercise in a single adjustment.
- Jim trains alone, with no spotter. Never program max (1RM) attempts or sets to failure on barbell bench press, squat variations or good mornings; stop those with at least 2 reps in reserve and set the safety arms first. Estimate e1RM from sets of 3–8 reps instead. Dumbbell, machine and cable work may go to 1 RIR. This is stored as the standing "Training alone" rule in `site/data/restrictions.js`.

## Fitness tests

Run every 4–6 weeks during a test week that replaces normal sessions. Test rested (no hard carry or long run in the prior 48–72 hours) and under the same conditions each time.

| Test | Protocol | Benchmark |
| --- | --- | --- |
| Estimated 1RM | Main lifts, one set of 3–5 reps stopped at about 2 RIR (training alone: no max attempts); convert with Epley | Trend only |
| Pack test | 3 miles, flat, 45 lb pack, walking only | 45 min or less |
| Timed uphill pack hike | Same local trail each time, 20 lb pack | Beat previous time |
| Loaded step-ups | 40 min, 16–18 in box, 40 lb pack; total reps | Over 1,100 = top score |
| Two-handed carry | Same load each hand at about 5 km/h; time or distance | Beat previous result |
| Sandbag get-up and run | 5 min, 60 lb bag, cones 40 ft apart; lengths | Over 32 = top score |
| Strict pull-ups | Max reps, no kipping | Over 20 = top score |
| Dead hang | Max time | Over 200 s = top score |
| Body weight and measurements | Weekly weigh-in; arm, chest, thigh every 4 weeks | Slow upward trend |

## Formulas

These formulas turn logged workouts into numbers that can be compared over time. In each one, w = weight lifted, r = reps completed, and units stay the same throughout (lb or kg).

### Strength

**Estimated 1-rep max (Epley).** Most accurate from heavy sets of 3–5 reps and less reliable above 10 reps, so compare trends rather than single values.

```latex
\text{e1RM} = w \times \left(1 + \frac{r}{30}\right)
```

**Estimated 1-rep max (Brzycki).** Gives the same result as Epley at 10 reps and a slightly lower one below 10. Pick one formula and use it every time.

```latex
\text{e1RM} = w \times \frac{36}{37 - r}
```

**Weight for a target rep count.** Rearranged Epley: use the latest e1RM to choose a working weight.

```latex
w_{\text{target}} = \frac{\text{e1RM}}{1 + r_{\text{target}}/30}
```

**Load increase** after passing the 2-for-2 rule (see Progression): p = 0.02 to 0.05 for small or upper-body lifts, up to 0.10 for big lower-body lifts. Round to the nearest available plate or dumbbell.

```latex
w_{\text{new}} = w_{\text{current}} \times (1 + p)
```

### Volume and training load

**Volume load** for one exercise; sum across a week to track total work.

```latex
\text{Volume load} = \text{sets} \times \text{reps} \times w
```

**Weekly hard sets per muscle group.** Count sets ending within about 3 reps of failure. The target for muscle growth is 10 or more per muscle group per week.

**Session load (session-RPE method).** Rate the whole session 0–10 about 30 minutes after finishing, then multiply by its length in minutes. It works for lifting, running and carries alike.

```latex
\text{Session load} = \text{RPE}_{0\text{–}10} \times \text{minutes}
```

**Monotony and strain** (from the same method). High monotony means every day is equally hard, which raises fatigue risk.

```latex
\text{Monotony} = \frac{\text{mean daily load (7 days)}}{\text{SD of daily load (7 days)}}
\qquad
\text{Strain} = \text{weekly load} \times \text{Monotony}
```

### Endurance

**Maximum heart rate (Tanaka).** Typical error is about 10 bpm; use a measured max from a hard uphill effort if one is available.

```latex
\text{HR}_{\max} = 208 - 0.7 \times \text{age}
```

**Target heart rate (heart-rate reserve or Karvonen method).** Easy aerobic work is roughly 50–70% intensity; hard intervals are 85% and above. These bands are approximate, standard coaching values.

```latex
\text{HR}_{\text{target}} = (\text{HR}_{\max} - \text{HR}_{\text{rest}}) \times \text{intensity} + \text{HR}_{\text{rest}}
```

**Session spike check.** Keep this at 1.10 or below for runs, hikes and carries (see Progression).

```latex
\text{Spike ratio} = \frac{\text{this session's distance or duration}}{\text{longest session in the past 30 days}}
```

### Nutrition

```latex
\text{Daily protein (g)} = 1.6 \times \text{body weight (kg)}
\qquad
\text{Calorie target} = \text{maintenance calories} \times 1.05
```

### Tracking progress and setting targets

These are planning formulas built from the rules in this guide, not results from a single study.

**Rate of change per week** for any measure (e1RM, carry time, pack-test time, body weight). For timed tests where lower is better, a negative rate means improvement.

```latex
\text{Weekly rate} = \frac{\text{new} - \text{old}}{\text{old}} \times \frac{100\%}{\text{weeks between tests}}
```

**Next target** over the coming block of n weeks. Use the rate from the last 4–8 weeks, and a damping factor d of 0.5–0.8 because gains slow as fitness rises; use a smaller d for a trained lifter.

```latex
\text{Target} = \text{current} \times \left(1 + d \times \text{weekly rate} \times n\right)
```

**Decision rule.** If a measure misses its target by more than half, or stalls for 2–3 weeks, keep the load the same, check recovery (sleep, calories, protein, session load) and consider a deload. Do not raise the target.
