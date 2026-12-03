# JSON answer fenced as ```JSON is rejected

A custom executor answers every judgment with valid JSON in a code fence tagged `JSON` (set `FENCE_TAG` to try `Json`, `jsonc` or `json`). No model or key is needed. The test opens https://example.com.

1. `npm install`
2. `npx e2e run`

Expected: `agent.waitFor` passes after one call, as it does with `FENCE_TAG=json`.

Actual (e2e 0.26.0): `MODEL_OUTPUT_INVALID: response text is not a single JSON value`, until `maxModelCalls` runs out.
