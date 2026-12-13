"""Convert exercise_library.csv into site/data/exercises.js and check the week plan.

Run from the project folder:  python tools/build_site_data.py
"""
import csv, json, os, re, sys, datetime

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
csv_path = os.path.join(root, "exercise_library.csv")
out_path = os.path.join(root, "site", "data", "exercises.js")

rows = list(csv.DictReader(open(csv_path, encoding="utf-8")))
lists = {"primary_muscles", "secondary_muscles", "substitutes"}
ex = {}
for r in rows:
    d = {k: ([x for x in v.split(";") if x] if k in lists else v) for k, v in r.items()}
    d["equipment"] = [x for x in r["equipment"].split(" | ") if x]
    ex[r["exercise_id"]] = d

with open(out_path, "w", encoding="utf-8") as f:
    f.write("/* Generated from exercise_library.csv by tools/build_site_data.py. Do not edit by hand. */\n")
    f.write("window.WO_DATA = window.WO_DATA || {};\nwindow.WO_DATA.exercises = ")
    json.dump(ex, f, ensure_ascii=False, indent=0)
    f.write(";\n")
print(f"wrote {len(ex)} exercises -> {out_path}")

def load_js(name, key):
    txt = open(os.path.join(root, "site", "data", name), encoding="utf-8").read()
    m = re.search(r"window\.WO_DATA\.%s\s*=\s*(.*);\s*$" % key, txt, re.S)
    return json.loads(m.group(1))

week = load_js("week.js", "week")
msgs = load_js("messages.js", "messages")
_ids = [m.get("id") for m in msgs]
if len(_ids) != len(set(_ids)) or not all(m.get("date") and m.get("text") for m in msgs):
    print("plan check: messages.js needs unique ids and a date and text on every message"); sys.exit(1)
restr = load_js("restrictions.js", "restrictions")

def ids_in(block):
    for k in ("items", "stations"):
        for it in block.get(k, []):
            yield it["exercise"]
    if "exercise" in block:
        yield block["exercise"]
    if "alternative" in block:
        yield block["alternative"]["exercise"]

problems = []

# ---- format checks (see PLAN_FORMAT.md) ----
def num(v, name, where, lo=0, allow_none=False):
    if v is None and allow_none: return
    if not isinstance(v, (int, float)) or isinstance(v, bool) or v < lo:
        problems.append(f"{where}: '{name}' must be a number >= {lo} (got {v!r})")

BLOCK_TYPES = {"warmup", "mobility", "test", "strength", "circuit", "cardio", "rest"}
for d in week["days"]:
    for bi, b in enumerate(d["blocks"]):
        w = f"{d['date']} block {bi + 1} ({b.get('type')})"
        t = b.get("type")
        if t not in BLOCK_TYPES:
            problems.append(f"{w}: unknown block type"); continue
        if t in ("warmup", "mobility", "test") and not b.get("items"):
            problems.append(f"{w}: needs 'items'")
        if t == "strength":
            if not b.get("exercise"): problems.append(f"{w}: needs 'exercise'")
            if isinstance(b.get("sets"), list):
                for s in b["sets"]:
                    if "reps" not in s: problems.append(f"{w}: every set needs 'reps'")
                    if "weight" in s: num(s["weight"], "weight", w, allow_none=True)
            else:
                num(b.get("sets", 3), "sets", w, 1)
            num(b.get("rest_sec", 120), "rest_sec", w)
        if t == "circuit":
            st = b.get("stations") or []
            if not st: problems.append(f"{w}: needs 'stations'")
            R = b.get("rounds", 3); num(R, "rounds", w, 1)
            for k in ("work_sec", "transition_sec", "round_rest_sec", "ready_sec", "set_rest_sec"):
                if k in b: num(b[k], k, w)
            if b.get("order", "circuit") not in ("circuit", "stations"):
                problems.append(f"{w}: 'order' must be 'circuit' or 'stations'")
            for si, s in enumerate(st):
                ws = f"{w} station {si + 1}"
                if not s.get("exercise"): problems.append(f"{ws}: needs 'exercise'")
                if not s.get("reps") and not s.get("time_sec"): problems.append(f"{ws}: needs 'reps' or 'time_sec'")
                for k in ("time_sec", "work_sec", "switch_sec", "rest_after_sec"):
                    if k in s: num(s[k], k, ws)
                if "rounds" in s: num(s["rounds"], "rounds", ws, 1)
                if "weight" in s: num(s["weight"], "weight", ws, allow_none=True)
                n = s.get("sides", 2 if s.get("per_side") else 1)
                num(n, "sides", ws, 1)
                if "side_labels" in s and len(s["side_labels"]) != n:
                    problems.append(f"{ws}: 'side_labels' needs {n} labels")
        if t == "cardio":
            if not b.get("exercise"): problems.append(f"{w}: needs 'exercise'")
            num(b.get("duration_min"), "duration_min", w, 1)

for day in week["days"]:
    d = datetime.date.fromisoformat(day["date"])
    for b in day["blocks"]:
        for i in ids_in(b):
            if i not in ex:
                problems.append(f"{day['date']}: unknown exercise '{i}'"); continue
            for rs in restr:
                if not (datetime.date.fromisoformat(rs["start"]) <= d <= datetime.date.fromisoformat(rs["end"])):
                    continue
                for rule in rs["rules"]:
                    hit = i in rule.get("exercises", []) or any(ex[i].get(c) in v for c, v in rule.get("where", {}).items())
                    if hit and rule["action"] == "exclude":
                        problems.append(f"{day['date']}: '{i}' is excluded by '{rs['title']}'")
print("plan check:", "OK" if not problems else "\n  " + "\n  ".join(problems))
sys.exit(1 if problems else 0)
