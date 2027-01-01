/*
  One week of workouts. Written by the weekly planner (Saturday evening) and adjusted
  each evening by the nightly adjuster. The site only displays what is here.

  Full field reference: PLAN_FORMAT.md in the project folder.
  Block types (each has its own renderer in js/blocks/):
    warmup / mobility : items [{exercise, dose}]. Warm-ups are short and session-specific;
                        no cool-down blocks (mobility only as optional rest-day work).
    test              : items [{exercise, measure}]
    strength          : straight sets of one exercise, full rest. "sets" is a number
                        (with reps/weight) or an array of set objects for ramps.
    circuit           : stations done in order, repeated for "rounds". Timed: each station
                        works for its "time_sec", else the block's "work_sec" (default 40);
                        "per_side" stations run that time once per side.
    cardio            : one endurance session, optional "alternative" (e.g. rain plan).
    rest              : a rest day note.
  weight: number in lb, or null = "find it" (find-your-weights week or new exercise).
*/
window.WO_DATA = window.WO_DATA || {};
window.WO_DATA.week = {
  "id": "2026-12-27",
  "start": "2026-12-27",
  "end": "2027-01-02",
  "block": 1,
  "week_in_block": 3,
  "title": "Week 3 · Build (travel week)",
  "purpose": "Keep building around the Florida trip: full-body lifting at home on Sunday and Saturday, short bodyweight circuits and an easy run while away, rest on both driving days. Still no deep knee bends; easy cardio stays at heart rate 140 or lower.",
  "days": [
    {
      "date": "2026-12-27",
      "title": "Full body A",
      "focus": "Bench work sets; full-body circuit",
      "est_minutes": 55,
      "blocks": [
        {
          "type": "warmup",
          "title": "Warm-up (~4 min)",
          "items": [
            {
              "exercise": "band_pull_apart",
              "dose": "15"
            },
            {
              "exercise": "scap_pull_up",
              "dose": "8"
            },
            {
              "exercise": "push_up",
              "dose": "8, easy"
            }
          ],
          "note": "Then the lighter ramp-up sets of the main lift finish the warm-up."
        },
        {
          "type": "strength",
          "title": "Main lift",
          "exercise": "bench_press",
          "rest_sec": 180,
          "note": "Safety arms just below chest height. Stop each set with 2+ reps left.",
          "sets": [
            {
              "label": "Warm-up",
              "reps": "10",
              "weight": 45
            },
            {
              "label": "Ramp",
              "reps": "5",
              "weight": 95
            },
            {
              "label": "Ramp",
              "reps": "3",
              "weight": 115
            },
            {
              "label": "Work 1",
              "reps": "6–8",
              "weight": 125,
              "rir": "2–3"
            },
            {
              "label": "Work 2",
              "reps": "6–8",
              "weight": 125,
              "rir": "2–3"
            },
            {
              "label": "Work 3",
              "reps": "6–8",
              "weight": 125,
              "rir": "2–3",
              "key": true
            }
          ]
        },
        {
          "type": "circuit",
          "title": "Circuit",
          "rounds": 3,
          "work_sec": 40,
          "transition_sec": 30,
          "round_rest_sec": 90,
          "note": "Set up every station first. Face pull on the Weider, Pallof on the Titan.",
          "stations": [
            {
              "exercise": "sled_backward_drag",
              "time_sec": 30,
              "weight": 315
            },
            {
              "exercise": "one_arm_db_row",
              "reps": "10–12",
              "per_side": true,
              "weight": 40
            },
            {
              "exercise": "single_leg_rdl",
              "reps": "10–12",
              "per_side": true,
              "weight": 45,
              "note": "Slow 3 s lowering"
            },
            {
              "exercise": "db_shoulder_press",
              "reps": "10–13",
              "weight": 25
            },
            {
              "exercise": "face_pull",
              "reps": "12–15",
              "weight": 80,
              "note": "Weider, high pulley"
            },
            {
              "exercise": "pallof_press",
              "reps": "10–12",
              "per_side": true,
              "weight": 40,
              "note": "Titan cable"
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-28",
      "title": "Rest (driving)",
      "focus": "Travel day",
      "est_minutes": 0,
      "blocks": [
        {
          "type": "rest",
          "note": "Driving to Florida. Full rest day."
        }
      ]
    },
    {
      "date": "2026-12-29",
      "title": "Travel circuit A",
      "focus": "Bodyweight push, glutes, core",
      "est_minutes": 30,
      "blocks": [
        {
          "type": "warmup",
          "title": "Warm-up (~4 min)",
          "items": [
            {
              "exercise": "cat_cow",
              "dose": "6 slow reps"
            },
            {
              "exercise": "inchworm",
              "dose": "5"
            },
            {
              "exercise": "bird_dog",
              "dose": "6 per side"
            }
          ]
        },
        {
          "type": "circuit",
          "title": "Bodyweight circuit",
          "rounds": 4,
          "work_sec": 40,
          "transition_sec": 15,
          "round_rest_sec": 60,
          "note": "No equipment needed. Stop each set with 1–2 reps left.",
          "stations": [
            {
              "exercise": "push_up",
              "reps": "12–20"
            },
            {
              "exercise": "single_leg_glute_bridge",
              "reps": "12–15",
              "per_side": true
            },
            {
              "exercise": "pike_push_up",
              "reps": "8–12",
              "note": "Feet on the floor, hips high"
            },
            {
              "exercise": "superman_hold",
              "time_sec": 30
            },
            {
              "exercise": "side_plank",
              "time_sec": 30,
              "sides": 2,
              "side_labels": [
                "Left",
                "Right"
              ],
              "switch_sec": 5
            },
            {
              "exercise": "dead_bug",
              "reps": "10",
              "per_side": true,
              "note": "Slow; low back flat"
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-30",
      "title": "Easy run",
      "focus": "Easy aerobic base",
      "est_minutes": 35,
      "blocks": [
        {
          "type": "cardio",
          "title": "Run",
          "exercise": "trail_run_easy",
          "duration_min": 30,
          "intensity": "Easy: heart rate 140 or lower (RPE 3–4)",
          "note": "Any flat path. Kayaking instead? Log it as an activity."
        }
      ]
    },
    {
      "date": "2026-12-31",
      "title": "Travel circuit B",
      "focus": "Bodyweight push, glutes, core",
      "est_minutes": 30,
      "blocks": [
        {
          "type": "warmup",
          "title": "Warm-up (~4 min)",
          "items": [
            {
              "exercise": "cat_cow",
              "dose": "6 slow reps"
            },
            {
              "exercise": "inchworm",
              "dose": "5"
            },
            {
              "exercise": "bird_dog",
              "dose": "6 per side"
            }
          ]
        },
        {
          "type": "circuit",
          "title": "Bodyweight circuit",
          "rounds": 4,
          "work_sec": 40,
          "transition_sec": 15,
          "round_rest_sec": 60,
          "note": "Stop each set with 1–2 reps left. Kayaking too? Circuit first, or hours apart.",
          "stations": [
            {
              "exercise": "decline_push_up",
              "reps": "10–15",
              "note": "Feet on a chair or bed"
            },
            {
              "exercise": "single_leg_glute_bridge",
              "reps": "12–15",
              "per_side": true
            },
            {
              "exercise": "close_grip_push_up",
              "reps": "8–12"
            },
            {
              "exercise": "side_plank",
              "time_sec": 30,
              "sides": 2,
              "side_labels": [
                "Left",
                "Right"
              ],
              "switch_sec": 5,
              "note": "Hips high, body straight"
            },
            {
              "exercise": "hollow_body_hold",
              "time_sec": 30
            },
            {
              "exercise": "reverse_crunch",
              "reps": "12–15"
            }
          ]
        }
      ]
    },
    {
      "date": "2027-01-01",
      "title": "Rest or short easy run",
      "focus": "Travel day; run optional",
      "est_minutes": 20,
      "blocks": [
        {
          "type": "cardio",
          "title": "Optional run",
          "exercise": "trail_run_easy",
          "duration_min": 20,
          "intensity": "Easy: heart rate 140 or lower (RPE 3)",
          "note": "Optional, before the drive. Full rest is fine too."
        }
      ]
    },
    {
      "date": "2027-01-02",
      "title": "Full body B",
      "focus": "Trap bar work sets; carries",
      "est_minutes": 55,
      "blocks": [
        {
          "type": "warmup",
          "title": "Warm-up (~4 min)",
          "items": [
            {
              "exercise": "glute_bridge",
              "dose": "10"
            },
            {
              "exercise": "lateral_band_walk",
              "dose": "10 steps each way"
            }
          ],
          "note": "Then the lighter ramp-up sets of the main lift finish the warm-up."
        },
        {
          "type": "strength",
          "title": "Main lift",
          "exercise": "trap_bar_deadlift",
          "rest_sec": 180,
          "note": "High handles. Keep the knee bend under 90°.",
          "sets": [
            {
              "label": "Warm-up",
              "reps": "8",
              "weight": 45
            },
            {
              "label": "Ramp",
              "reps": "5",
              "weight": 135
            },
            {
              "label": "Ramp",
              "reps": "3",
              "weight": 165
            },
            {
              "label": "Work 1",
              "reps": "6–8",
              "weight": 185,
              "rir": "2–3"
            },
            {
              "label": "Work 2",
              "reps": "6–8",
              "weight": 185,
              "rir": "2–3"
            },
            {
              "label": "Work 3",
              "reps": "6–8",
              "weight": 185,
              "rir": "2–3",
              "key": true
            }
          ]
        },
        {
          "type": "circuit",
          "title": "Circuit",
          "rounds": 3,
          "work_sec": 40,
          "transition_sec": 30,
          "round_rest_sec": 90,
          "note": "Set up every station first. Lateral raise on the Titan.",
          "stations": [
            {
              "exercise": "sled_push",
              "time_sec": 60,
              "weight": 260,
              "note": "Short steps; no deep knee bend"
            },
            {
              "exercise": "db_bench_press",
              "reps": "10–12",
              "weight": 50
            },
            {
              "exercise": "chest_supported_db_row",
              "reps": "10–13",
              "weight": 35
            },
            {
              "exercise": "farmers_carry",
              "time_sec": 44,
              "weight": 50,
              "note": "Weight is per hand"
            },
            {
              "exercise": "cable_lateral_raise",
              "reps": "12–15",
              "per_side": true,
              "weight": 30,
              "note": "Titan, low pulley"
            },
            {
              "exercise": "dead_bug",
              "reps": "8",
              "per_side": true,
              "weight": 10,
              "note": "10 lb dumbbell per hand"
            }
          ]
        }
      ]
    }
  ]
};
