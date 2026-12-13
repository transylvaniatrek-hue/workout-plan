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
  "id": "2026-W51",
  "start": "2026-12-13",
  "end": "2026-12-19",
  "block": 1,
  "week_in_block": 1,
  "title": "Week 1 · Find your weights",
  "purpose": "Find working weights for every lift, get baseline pull-up, dead-hang and easy-run numbers, and keep volume moderate while the knee restriction is active. No deep knee bends all week.",
  "days": [
    {
      "date": "2026-12-13",
      "title": "Upper A",
      "focus": "Find bench press and upper-body circuit weights",
      "est_minutes": 50,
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
          "rest_sec": 150,
          "note": "Set the safety arms just below chest height first. Work up to one top set and stop adding weight when the bar slows or form changes. No max attempts.",
          "sets": [
            {
              "label": "Warm-up",
              "reps": "10",
              "weight": 45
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
          "note": "Round 1: find a weight you can lift 10–12 times with 2–3 reps left. Keep it for rounds 2–3.",
          "stations": [
            {
              "exercise": "one_arm_db_row",
              "reps": "10–12",
              "per_side": true,
              "weight": null
            },
            {
              "exercise": "db_shoulder_press",
              "reps": "10–12",
              "weight": null
            },
            {
              "exercise": "lat_pulldown",
              "reps": "10–12",
              "weight": null
            },
            {
              "exercise": "face_pull",
              "reps": "12–15",
              "weight": null
            },
            {
              "exercise": "ez_bar_curl",
              "reps": "10–12",
              "weight": null
            },
            {
              "exercise": "plank",
              "time_sec": 30
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-14",
      "title": "Lower A (knee-safe)",
      "focus": "Hinge strength without deep knee bends",
      "est_minutes": 35,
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
              "weight": 45
            },
            {
              "label": "Ramp",
              "reps": "6",
              "weight": null
            },
            {
              "label": "Ramp",
              "reps": "4",
              "weight": null
            },
            {
              "label": "Top set",
              "reps": "6–8",
              "weight": null,
              "rir": "2–3",
              "key": true
            }
          ]
        },
        {
          "type": "circuit",
          "title": "Circuit",
          "rounds": 2,
          "work_sec": 40,
          "transition_sec": 30,
          "round_rest_sec": 90,
          "note": "2 rounds today to fit 35 min. Round 1 finds the weights, round 2 confirms them. Sled: load it so 30 s feels hard but steady. Set up every station before the main lift.",
          "stations": [
            {
              "exercise": "kb_swing",
              "reps": "12–15",
              "weight": null
            },
            {
              "exercise": "cable_pull_through",
              "reps": "12–15",
              "weight": null
            },
            {
              "exercise": "sled_backward_drag",
              "time_sec": 30,
              "weight": null
            },
            {
              "exercise": "suspension_hamstring_curl",
              "reps": "8–12"
            },
            {
              "exercise": "single_leg_calf_raise",
              "reps": "12–15",
              "per_side": true,
              "weight": null
            },
            {
              "exercise": "pallof_press",
              "reps": "10",
              "per_side": true,
              "note": "Band anchored to the rig"
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-15",
      "title": "Easy run",
      "focus": "Baseline easy-effort heart rate",
      "est_minutes": 30,
      "blocks": [
        {
          "type": "cardio",
          "title": "Run",
          "exercise": "treadmill_easy_run",
          "duration_min": 25,
          "intensity": "Easy: you can talk in full sentences (RPE 3–4)",
          "note": "Warm-up: walk briskly for the first 3–5 min, then settle into the easy pace. Log average heart rate if you have it. This sets your easy zone."
        }
      ]
    },
    {
      "date": "2026-12-16",
      "title": "Upper B + tests",
      "focus": "Baseline pull-ups and dead hang; find overhead press",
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
            }
          ],
          "note": "Then the lighter ramp-up sets of the main lift finish the warm-up."
        },
        {
          "type": "test",
          "title": "Baseline tests",
          "note": "Rest 3 min between tests. Stop the dead hang early if the front of the left shoulder pinches, and log the time you reached.",
          "items": [
            {
              "exercise": "pull_up",
              "measure": "Max strict reps",
              "unit": "reps"
            },
            {
              "exercise": "dead_hang",
              "measure": "Max time",
              "unit": "s"
            }
          ]
        },
        {
          "type": "strength",
          "title": "Main lift",
          "exercise": "overhead_press",
          "rest_sec": 150,
          "sets": [
            {
              "label": "Warm-up",
              "reps": "10",
              "weight": 45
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
              "rir": "3–4",
              "key": true
            }
          ],
          "note": "Left shoulder: you felt a pinch at the top of the DB press on Sunday. Set the safety arms first. Work up in small jumps and stop adding weight at the first pinch or when the bar slows; leave 3–4 reps in reserve on the top set this week. If it pinches even with the empty bar, stop pressing and note it."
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
              "exercise": "chest_supported_db_row",
              "reps": "10–12",
              "weight": 40,
              "note": "Start weight from Sunday's one-arm row (45 lb × 11–12). Drop to 35 if you get fewer than 10."
            },
            {
              "exercise": "db_bench_press",
              "reps": "10–12",
              "weight": 45,
              "note": "From Sunday's bench (e1RM about 216 lb). Go to 50 in round 2 if you have more than 3 reps left."
            },
            {
              "exercise": "suspension_inverted_row",
              "reps": "8–12"
            },
            {
              "exercise": "cable_lateral_raise",
              "reps": "12–15",
              "per_side": true,
              "weight": null,
              "note": "Left shoulder: pain-free range only; stop below shoulder height if it pinches."
            },
            {
              "exercise": "triceps_pushdown",
              "reps": "10–12",
              "weight": null
            },
            {
              "exercise": "dead_bug",
              "reps": "8",
              "per_side": true
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-17",
      "title": "Lower B + carries",
      "focus": "Glute strength, single-leg control and carries",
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
          "exercise": "hip_thrust",
          "rest_sec": 120,
          "sets": [
            {
              "label": "Warm-up",
              "reps": "10",
              "weight": 45
            },
            {
              "label": "Ramp",
              "reps": "6",
              "weight": null
            },
            {
              "label": "Ramp",
              "reps": "4",
              "weight": null
            },
            {
              "label": "Top set",
              "reps": "6–8",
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
          "transition_sec": 40,
          "round_rest_sec": 120,
          "note": "Carries are heavy: take the full 40 s to move between stations.",
          "stations": [
            {
              "exercise": "single_leg_rdl",
              "reps": "8–10",
              "per_side": true,
              "weight": null
            },
            {
              "exercise": "sled_push",
              "time_sec": 30,
              "weight": null,
              "note": "Short steps; no deep knee bend"
            },
            {
              "exercise": "farmers_carry",
              "time_sec": 40,
              "weight": null,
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
              "weight": null
            },
            {
              "exercise": "copenhagen_plank",
              "time_sec": 20,
              "sides": 2,
              "side_labels": [
                "Left",
                "Right"
              ],
              "switch_sec": 5,
              "note": "Knee on the bench (short-lever) version"
            }
          ]
        }
      ]
    },
    {
      "date": "2026-12-18",
      "title": "Easy ride",
      "focus": "Easy aerobic volume",
      "est_minutes": 60,
      "blocks": [
        {
          "type": "cardio",
          "title": "Ride",
          "exercise": "mtb_endurance_ride",
          "duration_min": 50,
          "intensity": "Easy: mostly conversational; walk steep technical climbs",
          "note": "Warm-up: keep the first 10 min very easy. Only if trails are dry and the PT is OK with biking. The nightly check will confirm the forecast.",
          "alternative": {
            "exercise": "treadmill_easy_run",
            "duration_min": 30,
            "when": "Rain, wet trails, or biking not cleared"
          }
        }
      ]
    },
    {
      "date": "2026-12-19",
      "title": "Rest",
      "focus": "Recover",
      "est_minutes": 10,
      "blocks": [
        {
          "type": "rest",
          "note": "Full rest day. Optional 10 min of easy mobility. The plan for week 2 is written tonight."
        },
        {
          "type": "mobility",
          "title": "Optional mobility",
          "items": [
            {
              "exercise": "cat_cow",
              "dose": "6"
            },
            {
              "exercise": "thoracic_open_book",
              "dose": "6 per side"
            },
            {
              "exercise": "foam_roll",
              "dose": "5 min, anywhere tight"
            }
          ]
        }
      ]
    }
  ]
};
