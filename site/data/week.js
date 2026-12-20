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
  "id": "2026-12-20",
  "start": "2026-12-20",
  "end": "2026-12-26",
  "block": 1,
  "week_in_block": 2,
  "title": "Week 2 · Build",
  "purpose": "Turn week 1's numbers into working weights: three work sets on each main lift and heavier circuit loads, moving hard sets toward 10 per muscle group. Still no deep knee bends; easy cardio stays easy (heart rate 140 or lower).",
  "days": [
    {
      "date": "2026-12-20",
      "title": "Upper A",
      "focus": "Bench work sets and upper-body circuit",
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
          "note": "Set up every station first. Face pull on the Weider; no cable swaps.",
          "stations": [
            {
              "exercise": "one_arm_db_row",
              "reps": "10–12",
              "per_side": true,
              "weight": 40
            },
            {
              "exercise": "db_shoulder_press",
              "reps": "10–13",
              "weight": 25,
              "note": "Beat last week's 12 reps"
            },
            {
              "exercise": "band_assisted_pull_up",
              "reps": "8–10",
              "note": "Purple band, foot in the loop"
            },
            {
              "exercise": "face_pull",
              "reps": "12–15",
              "weight": 80,
              "note": "Weider, high pulley"
            },
            {
              "exercise": "ez_bar_curl",
              "reps": "10–12",
              "weight": 50
            },
            {
              "exercise": "plank",
              "time_sec": 40
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-21",
      "title": "Lower A (knee-safe)",
      "focus": "Find trap bar deadlift; hinge and sled circuit",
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
          "note": "High handles. Keep the knee bend under 90°. Work up to one top set.",
          "sets": [
            {
              "label": "Warm-up",
              "reps": "8",
              "weight": null
            },
            {
              "label": "Ramp",
              "reps": "5",
              "weight": null
            },
            {
              "label": "Ramp",
              "reps": "3",
              "weight": null
            },
            {
              "label": "Top set",
              "reps": "5–8",
              "weight": null,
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
          "stations": [
            {
              "exercise": "kb_swing",
              "reps": "12–15",
              "weight": 44,
              "note": "Next bell up from 35"
            },
            {
              "exercise": "sled_backward_drag",
              "time_sec": 30,
              "weight": 205
            },
            {
              "exercise": "suspension_hamstring_curl",
              "reps": "12–15",
              "note": "Hips high the whole set"
            },
            {
              "exercise": "single_leg_calf_raise",
              "reps": "12–15",
              "per_side": true,
              "weight": 40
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
      "date": "2026-12-22",
      "title": "Easy ride",
      "focus": "Easy aerobic volume",
      "est_minutes": 50,
      "blocks": [
        {
          "type": "cardio",
          "title": "Ride",
          "exercise": "mtb_endurance_ride",
          "duration_min": 40,
          "intensity": "Easy: heart rate 140 or lower; walk steep climbs",
          "note": "Dry and 53°F; rain arrives in the evening, so ride by early afternoon.",
          "alternative": {
            "exercise": "treadmill_easy_run",
            "duration_min": 25,
            "when": "Rain or wet trails"
          }
        }
      ]
    },
    {
      "date": "2026-12-23",
      "title": "Upper B",
      "focus": "Overhead press work sets; grip",
      "est_minutes": 60,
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
            }
          ],
          "note": "Then the lighter ramp-up sets of the main lift finish the warm-up."
        },
        {
          "type": "strength",
          "title": "Main lift",
          "exercise": "overhead_press",
          "rest_sec": 180,
          "note": "Squeeze glutes; no leg drive.",
          "sets": [
            {
              "label": "Warm-up",
              "reps": "10",
              "weight": 45
            },
            {
              "label": "Ramp",
              "reps": "5",
              "weight": 65
            },
            {
              "label": "Ramp",
              "reps": "3",
              "weight": 80
            },
            {
              "label": "Work 1",
              "reps": "6–8",
              "weight": 90,
              "rir": "2–3"
            },
            {
              "label": "Work 2",
              "reps": "6–8",
              "weight": 90,
              "rir": "2–3"
            },
            {
              "label": "Work 3",
              "reps": "6–8",
              "weight": 90,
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
          "note": "Lateral raise on the Titan, pushdown on the Weider.",
          "stations": [
            {
              "exercise": "chest_supported_db_row",
              "reps": "10–13",
              "weight": 35,
              "note": "Beat last week's 12 reps"
            },
            {
              "exercise": "db_bench_press",
              "reps": "10–12",
              "weight": 50
            },
            {
              "exercise": "barbell_inverted_row",
              "reps": "10–12",
              "note": "Bar low in the rack"
            },
            {
              "exercise": "cable_lateral_raise",
              "reps": "12–15",
              "per_side": true,
              "weight": 25,
              "note": "Titan, low pulley"
            },
            {
              "exercise": "triceps_pushdown",
              "reps": "12–15",
              "weight": 70,
              "note": "Weider, high pulley"
            },
            {
              "exercise": "dead_hang",
              "time_sec": 30,
              "note": "Highest bar, feet off the floor"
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
    },
    {
      "date": "2026-12-24",
      "title": "Lower B + carries",
      "focus": "RDL work sets, sled and carries",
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
          "exercise": "romanian_deadlift",
          "rest_sec": 150,
          "note": "Barbell. Hinge only as far as your back stays flat.",
          "sets": [
            {
              "label": "Warm-up",
              "reps": "10",
              "weight": 65
            },
            {
              "label": "Ramp",
              "reps": "6",
              "weight": 95
            },
            {
              "label": "Ramp",
              "reps": "4",
              "weight": 135
            },
            {
              "label": "Work 1",
              "reps": "6–8",
              "weight": 155,
              "rir": "2–3"
            },
            {
              "label": "Work 2",
              "reps": "6–8",
              "weight": 155,
              "rir": "2–3"
            },
            {
              "label": "Work 3",
              "reps": "6–8",
              "weight": 155,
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
          "transition_sec": 40,
          "round_rest_sec": 120,
          "note": "Carries are heavy: use the full 40 s between stations.",
          "stations": [
            {
              "exercise": "single_leg_rdl",
              "reps": "8–10",
              "per_side": true,
              "weight": 45
            },
            {
              "exercise": "sled_push",
              "time_sec": 30,
              "weight": 240,
              "note": "Short steps; no deep knee bend"
            },
            {
              "exercise": "farmers_carry",
              "time_sec": 40,
              "weight": 50,
              "note": "Weight is per hand"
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
              "exercise": "cable_woodchop",
              "reps": "10",
              "per_side": true,
              "weight": 70,
              "note": "Titan cable"
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-25",
      "title": "Rest (Christmas)",
      "focus": "Full rest",
      "est_minutes": 0,
      "blocks": [
        {
          "type": "rest",
          "note": "Merry Christmas. Full rest day."
        }
      ]
    },
    {
      "date": "2026-12-26",
      "title": "Easy run + vest walk",
      "focus": "Easy aerobic base; first loaded walk",
      "est_minutes": 45,
      "blocks": [
        {
          "type": "cardio",
          "title": "Run",
          "exercise": "treadmill_easy_run",
          "duration_min": 25,
          "intensity": "Easy: heart rate 140 or lower (RPE 3–4)",
          "note": "Brisk walk the first 3–5 min. Slow down if HR passes 140."
        },
        {
          "type": "cardio",
          "title": "Vest walk",
          "exercise": "treadmill_vest_walk",
          "duration_min": 15,
          "intensity": "Easy: brisk walk, nose-breathing pace",
          "note": "Vest 20 lb or lighter. Log the vest weight in Notes."
        }
      ]
    }
  ]
};
