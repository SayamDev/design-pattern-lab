# Design Pattern Lab

Small, runnable TypeScript examples of all **23** patterns catalogued in *Design Patterns: Elements of Reusable Object-Oriented Software*. The pasted advice called them the “original 16”; the book contains 23.

Run `npm test` (Node 22.18+; tested with Node 26). The 23 examples have 25 behaviour tests. These are exercises, not a claim that every pattern belongs in production code. For an interview, explain the problem and trade-off of one or two examples clearly. The [Chain of Responsibility delivery note](docs/chain-short-circuit-cycle.md) and [PaymentAdapter delivery note](docs/payment-adapter-cycle.md) record two actual test-first changes and their trade-offs.

## Claude Code practice

Claude Code was connected to the existing Claude account on 2 Dec 2026. Start Claude Code **from this directory** and run `/delivery-cycle <small change>` for a focused change. The skill runs in the `delivery-coordinator` agent, which can call the read-only `estimator` and `read-only-reviewer` agents. The project workflow asks for estimate, plan, an observed failing test, implementation, verification and retrospective. The Stop hook checks the stage record; the verify-stage command runs the test suite. Hooks enforce recorded order and tests, but cannot prove design judgment or that a test truly preceded the implementation. Keep the commits and logs as evidence.

Run `python3 scripts/stage.py start "change name"` to begin a tracked cycle. Then use `python3 scripts/stage.py complete estimate`, `plan`, `red`, `green`, `verify`, `retro` in order. Each stage requires a short note; for red, paste a failing-test summary. The `verify` step runs the tests. The Stop hook will ask Claude to finish an active cycle before it stops. `python3 scripts/stage.py status` shows progress, and `python3 scripts/stage.py abandon "reason"` intentionally closes a cycle.

This lab is published at https://github.com/SayamDev/design-pattern-lab. A CV line should describe what was actually built and verified. The initial examples were written and tested together, so the project does not claim that each was developed with test-first commits.
