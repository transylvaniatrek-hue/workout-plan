# Workout site (local test version)

## Open it

Double-click `index.html` (or drag it into Chrome or Edge). No install or internet needed.

To see it at phone size on your computer: press F12, then Ctrl+Shift+M, and pick a phone in the toolbar at the top.

What you log is saved in that browser on that computer. Use the ⋯ menu > **Export log** to save it as a file.

## How it is organized

| Folder | What's in it | Who changes it |
| --- | --- | --- |
| `data/week.js` | The current week's workouts | The weekly planner, then the nightly adjuster |
| `data/restrictions.js` | PT or doctor restrictions, with start and end dates and rules | The planner, when a report or note mentions one |
| `data/exercises.js` | The exercise library | Generated from `exercise_library.csv` by `tools/build_site_data.py` |
| `js/blocks/` | One file per block type: strength, circuit, cardio, lists | Add a file here for a new workout feature |
| `js/core.js`, `js/timer.js`, `js/app.js` | Shared helpers, rest timer, page layout | Rarely |
| `css/style.css` | Look and feel | When adjusting the design |

After editing `exercise_library.csv`, run `python tools/build_site_data.py` from the project folder. It rebuilds `data/exercises.js` and also checks the week plan: every exercise must exist in the library, and none may break an active restriction.

## Later: moving to GitHub Pages

The data files are `.js` so the site works when opened straight from your disk. On GitHub Pages they become plain `.json` files loaded over the web, and logs go to the Google Sheet instead of the browser. The block renderers don't change.
