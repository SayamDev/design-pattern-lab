# Delivery cycle: stop at the first handler

**Problem:** The Chain of Responsibility example selected the first answer but called every handler because it used `map(...).find(...)`. A later handler could therefore run an unnecessary side effect.

## Estimate and plan

This was an XS change, estimated at 10–20 minutes. Keep the public `Handler` and `HandlerChain` interfaces. Accept the first result other than `undefined`, including an empty string. Return `unhandled` only if every handler declines. Test that a later handler is not called.

## Red

Added regression test `13b` with a counting handler after one that returns `""`, and after one that returns `"B"`. Before changing the implementation, the test failed because the later handler was called twice; the expected call count was zero. The return values were already correct, so the failure isolated the unwanted work.

## Green and verification

Replaced the eager `map` with a `for...of` loop that returns immediately on the first non-`undefined` value. All 24 tests pass. A read-only Claude Code reviewer found no blocking issue and suggested asserting the call count after each case; the test was updated accordingly. The old implementation was temporarily restored to confirm that the final test still fails against it, then the fix was restored.

## Retrospective

Keep the side-effect assertion: it catches a bug that a return-value-only test missed. Next time, make each case independently assert its own call count from the first draft of the test.

The test suite runs using Node's TypeScript stripping. It does not include a `tsc` type-check, so these checks establish runtime behaviour but do not prove static type correctness. This is one real test-first change; the initial set of 23 examples was not produced as separate red/green commits.
