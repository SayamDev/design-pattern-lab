# PaymentAdapter delivery cycle

The `/delivery-cycle` skill ran inside the `delivery-coordinator` agent on 2 December 2026. Its recorded stages were estimate, plan, red, green, verify and retro, in that order. The coordinator consulted the estimator and read-only reviewer agents.

The change rejects negative or non-finite pound amounts before calling the old payment system. A new regression test first failed against the unchanged implementation with `Missing expected exception (RangeError): should reject NaN`. The guard was then added, and the focused tests and full suite passed (25/25). The test also checks that invalid amounts never reach `OldPayments.chargePence`; zero and negative zero remain accepted.

The review found no blocking issue. The retrospective noted that separate subtests for each invalid amount would make the red run more informative. Runtime type validation, sub-penny rounding and floating-point precision were outside this exercise. The stage record is local and ignored by Git; this note records the evidence without claiming that a hook can prove the quality of every engineering decision.
