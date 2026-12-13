# Workout plan

Jim's training program: an AI-planned week of workouts served as a phone-friendly website.

**Site:** https://transylvaniatrek-hue.github.io/workout-plan/ (add it to your phone's home screen).

## How it works

1. Jim logs workouts on the site. Each day's log is sent automatically to the **Workout log** Google Sheet (setup: `google-apps-script/SETUP.md`).
2. **Nightly adjuster** (Claude scheduled task, Sunday–Friday evenings, instructions in `planner/nightly.md`): reads the logs and adjusts the rest of the week.
3. **Weekly planner** (Claude scheduled task, Saturday evening, instructions in `planner/weekly.md`): reviews the week, keeps `block-plan.md` current, and writes next week's plan.
4. Both write their changes to `changelog.md` and can leave Jim a short message on the site (`site/data/messages.js`).
5. Every push to `main` runs **Check and deploy site** (`.github/workflows/deploy.yml`). It rebuilds the exercise data, checks the plan (`tools/build_site_data.py`), and only publishes if the check passes. A bad plan never reaches the phone; the last good version stays live.

## Layout

| Path | What it is |
| --- | --- |
| `site/` | The website (published to GitHub Pages) |
| `site/data/week.js` | This week's plan |
| `site/data/restrictions.js` | PT, doctor and standing restrictions |
| `exercise_library.csv` | Every exercise the planner may use |
| `rescue_workout_equipment.csv` | Equipment in the home gym |
| `Training best practices strength, circuits, endurance and progression.md` | The rule set the planner follows |
| `Training best practices background and research.md`, `... sources.md` | Background research and sources |
| `PLAN_FORMAT.md` | Exact format of the plan, restriction and log files |
| `coach-notes.md` | The planner's running notes |
| `changelog.md` | Every plan change and its reason |
| `block-plan.md` | The current 4–6 week block |
| `planner/` | Instructions for the nightly and weekly scheduled tasks |
| `google-apps-script/` | The script that receives logs into the Google Sheet, and its setup steps |
| `site/data/messages.js` | Messages from the planner shown on the site |
| `history/weeks/` | Past weeks' plans |
| `tools/build_site_data.py` | Rebuilds `site/data/exercises.js` and checks the plan |
| `ai-test/` | Test prompt and fake log for trying the planner by hand |

## Logs

Logs are saved on the phone and sent automatically to the Workout log Google Sheet. The ⋯ menu's Export log is only a backup.
