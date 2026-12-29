/*
  Active and past training restrictions (PT, doctor, injury, equipment, schedule).
  The planner adds a new entry whenever a report or note mentions one, and never deletes
  old entries: once "end" has passed they simply stop applying.

  Each rule matches exercises in exercise_library.csv either by column values
  ("where": {"column": ["value", ...]}) or by id ("exercises": ["id", ...]).
    action "exclude"  -> the exercise must not be programmed while active
    action "caution"  -> allowed, but follow the note (shown as an amber tag in the site)
  Optional: "tag" (short text for the amber tag, default "Caution"),
            "show_banner": false (standing rules that should not show a banner every day).
  Dates are inclusive, YYYY-MM-DD. Standing rules use end "9999-12-31".
*/
window.WO_DATA = window.WO_DATA || {};
window.WO_DATA.restrictions = [
  {
    "id": "pt-knee-2026-12",
    "title": "No deep knee bends",
    "source": "Physical therapist",
    "start": "2026-12-12",
    "end": "2027-01-20",
    "summary": "Avoid deep knee bends. Extended to Jan 20 (Jim, Dec 27 note).",
    "rules": [
      {
        "action": "exclude",
        "where": {
          "deep_knee_flexion": [
            "yes"
          ]
        }
      },
      {
        "action": "caution",
        "where": {
          "deep_knee_flexion": [
            "partial"
          ]
        },
        "note": "Keep the knee bend shallower than about 90 degrees. Stop if the knee complains."
      }
    ]
  },
  {
    "id": "knee-copenhagen-2026-12",
    "title": "No Copenhagen planks",
    "source": "Jim (session note)",
    "start": "2026-12-18",
    "end": "2027-01-20",
    "summary": "Right knee was uncomfortable under the bench pressure. Use side planks instead; review with the knee restriction (extended to Jan 20).",
    "rules": [
      {
        "action": "exclude",
        "exercises": [
          "copenhagen_plank"
        ]
      }
    ]
  },
  {
    "id": "solo-barbell",
    "title": "Training alone",
    "source": "Jim",
    "start": "2026-12-12",
    "end": "9999-12-31",
    "show_banner": false,
    "summary": "No spotter. Heavy work is fine, but no max attempts on lifts where a failed rep pins you.",
    "rules": [
      {
        "action": "caution",
        "tag": "Solo",
        "exercises": [
          "bench_press",
          "incline_bench_press",
          "close_grip_bench_press",
          "back_squat",
          "front_squat",
          "box_squat",
          "zercher_squat",
          "good_morning"
        ],
        "note": "No spotter: no max or to-failure sets; stop with at least 2 reps left. Set the safety arms first (bench: just below chest height; squats: just below the bottom position)."
      }
    ]
  },
  {
    "id": "jim-dislikes",
    "title": "Exercises Jim doesn't want",
    "source": "Jim",
    "start": "2026-12-15",
    "end": "9999-12-31",
    "show_banner": false,
    "summary": "Jim asked not to do these again. Use a substitute (kb_swing or hip_thrust for the pull-through).",
    "rules": [
      {
        "action": "exclude",
        "exercises": [
          "cable_pull_through"
        ]
      }
    ]
  }
];
