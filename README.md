# Design Pattern Lab

Small, runnable TypeScript examples of all **23** patterns catalogued in *Design Patterns: Elements of Reusable Object-Oriented Software*. The pasted advice called them the “original 16”; the book contains 23.

Run `npm test` (Node 22.18+; tested with Node 26). Each example has a behaviour test. These are exercises, not a claim that every pattern belongs in production code. For an interview, explain the problem and trade-off of one or two examples clearly.

## Claude Code practice

Claude Code is installed on this computer but was not signed in when this kit was created. After you sign in, start it **from this directory** and run `/delivery-cycle` for a focused change. The project skill asks for estimate, plan, failing test, implementation, verification and retrospective. The Stop hook checks the stage record and runs tests if a cycle is active. Hooks can enforce the recorded stage order and tests; they cannot prove that a human thought through design well or that the test was truly written before the code. Keep the commits and logs as evidence.

Run `python3 scripts/stage.py start "change name"` to begin a tracked cycle. Then use `python3 scripts/stage.py complete estimate`, `plan`, `red`, `green`, `verify`, `retro` in order. Each stage requires a short note; for red, paste a failing-test summary. The `verify` step runs the tests. The Stop hook will ask Claude to finish an active cycle before it stops. `python3 scripts/stage.py status` shows progress, and `python3 scripts/stage.py abandon "reason"` intentionally closes a cycle.

This is a local practice repository. Publish it only after you have reviewed its code and tested your account access. A CV line should say what you actually built and verified, and link to the published repository only after publication.
