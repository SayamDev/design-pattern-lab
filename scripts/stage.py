#!/usr/bin/env python3
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT / ".delivery" / "active.json"
STAGES = ["estimate", "plan", "red", "green", "verify", "retro"]

def save(data):
    STATE.parent.mkdir(exist_ok=True)
    STATE.write_text(json.dumps(data, indent=2) + "\n")

def main():
    op = sys.argv[1] if len(sys.argv) > 1 else "status"
    data = json.loads(STATE.read_text()) if STATE.exists() else None
    if op == "start":
        if data and not data.get("closed"):
            raise SystemExit("An active cycle already exists. Complete or abandon it first.")
        if len(sys.argv) < 3: raise SystemExit("Usage: stage.py start 'title'")
        save({"title": sys.argv[2], "started": datetime.now(timezone.utc).isoformat(), "completed": [], "notes": {}, "closed": False})
        print("Started:", sys.argv[2]); return
    if op == "status":
        print(json.dumps(data or {"active": False}, indent=2)); return
    if not data or data.get("closed"): raise SystemExit("No active cycle.")
    if op == "abandon":
        if len(sys.argv) < 3: raise SystemExit("Give a reason for abandoning this cycle.")
        data.update(closed=True, abandoned=sys.argv[2]); save(data); print("Abandoned"); return
    if op != "complete" or len(sys.argv) < 4: raise SystemExit("Usage: stage.py complete <stage> 'evidence note'")
    stage, note = sys.argv[2], sys.argv[3].strip()
    expected = STAGES[len(data["completed"])] if len(data["completed"]) < len(STAGES) else None
    if stage != expected: raise SystemExit(f"Next stage is {expected!r}, not {stage!r}.")
    if len(note) < 12: raise SystemExit("Provide a meaningful evidence note (at least 12 characters).")
    if stage == "verify":
        result = subprocess.run(["npm", "test"], cwd=ROOT)
        if result.returncode: raise SystemExit("Tests failed; verify stage remains open.")
    data["completed"].append(stage)
    data["notes"][stage] = note
    if stage == "retro": data["closed"] = True
    save(data)
    print("Completed", stage)

if __name__ == "__main__": main()
