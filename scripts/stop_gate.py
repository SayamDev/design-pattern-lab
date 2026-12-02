#!/usr/bin/env python3
import json
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
try: hook_input = json.load(sys.stdin)
except (ValueError, TypeError): hook_input = {}
if hook_input.get("stop_hook_active"): sys.exit(0)
state_path = root / ".delivery" / "active.json"
if not state_path.exists(): sys.exit(0)
state = json.loads(state_path.read_text())
if state.get("closed"): sys.exit(0)
stages = ["estimate", "plan", "red", "green", "verify", "retro"]
next_stage = stages[len(state.get("completed", []))]
print(f"Active delivery cycle '{state['title']}' is unfinished. Next stage: {next_stage}. Complete it or abandon with a reason.", file=sys.stderr)
sys.exit(2)
