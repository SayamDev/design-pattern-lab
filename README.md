# Design Pattern Lab

Small, runnable TypeScript examples of all **23** patterns catalogued in *Design Patterns: Elements of Reusable Object-Oriented Software*. The pasted advice called them the “original 16”; the book contains 23.

Run `npm test` (Node 22.18+; tested with Node 26). The 23 examples have 24 behaviour tests. These are exercises, not a claim that every pattern belongs in production code. For an interview, explain the problem and trade-off of one or two examples clearly. The [Chain of Responsibility delivery note](docs/chain-short-circuit-cycle.md) records one actual test-first change and its trade-off.

## Claude Code practice

Claude Code was connected to the existing Claude account on 2 Dec 2026. A read-only check confirmed that `/delivery-cycle`, `estimator` and `read-only-reviewer` load from this project. Start Claude Code **from this directory** and run `/delivery-cycle` for a focused change. The project skill asks for estimate, plan, failing test, implementation, verification and retrospective. The Stop hook checks the stage record; the verify-stage command runs the test suite. Hooks can enforce the recorded stage order and tests; they cannot prove that a human thought through design well or that the test was truly written before the code. Keep the commits and logs as evidence.

Run `python3 scripts/stage.py start "change name"` to begin a tracked cycle. Then use `python3 scripts/stage.py complete estimate`, `plan`, `red`, `green`, `verify`, `retro` in order. Each stage requires a short note; for red, paste a failing-test summary. The `verify` step runs the tests. The Stop hook will ask Claude to finish an active cycle before it stops. `python3 scripts/stage.py status` shows progress, and `python3 scripts/stage.py abandon "reason"` intentionally closes a cycle.

This lab is published at https://github.com/SayamDev/design-pattern-lab. A CV line should describe what was actually built and verified. The initial examples were written and tested together, so the project does not claim that each was developed with test-first commits.
