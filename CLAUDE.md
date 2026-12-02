# Practice rules

Use the `/delivery-cycle` skill for each bounded code change. Keep the work in TypeScript. Show the user what problem each design pattern solves and its trade-off. Do not add patterns merely to make code look sophisticated. Before calling a change complete, run `npm test`, inspect the diff, and summarize any limits.

For an active cycle, run `python3 scripts/stage.py status` and complete the recorded stages in order. Never mark a stage complete without doing its work. The reviewer subagent is read-only. Do not push or publish without explicit user approval.
