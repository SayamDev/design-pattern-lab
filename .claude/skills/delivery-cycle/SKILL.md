---
name: delivery-cycle
description: Run a small software change through estimation, planning, test-first development, verification and retrospective.
---

For the requested change:

1. Start a tracked cycle: `python3 scripts/stage.py start "short title"`.
2. **Estimate:** state scope, unknowns and a rough effort range. Record with `python3 scripts/stage.py complete estimate "note"`.
3. **Plan:** describe acceptance criteria, interfaces and a small implementation path. Invite a three-amigos style review of product, engineering and test viewpoints if the requirement is ambiguous. Record the plan stage.
4. **Red:** add a behaviour test and run it to see the intended failure. Record a brief failing-test summary.
5. **Green:** implement the smallest change that passes the test. Run tests and record.
6. **Verify:** run the full checks, inspect the diff, and use the read-only reviewer subagent for a critique. Record the stage; the stage script re-runs tests.
7. **Retro:** note one thing to keep and one to improve. Record the final stage.

Use the stage command in this order: `python3 scripts/stage.py complete <stage> "evidence"`. Never claim a red phase if no failing test was observed. If an existing change makes red impossible, say so and use `abandon` with a reason rather than manufacturing evidence. Hooks check state and tests, not design judgment.
