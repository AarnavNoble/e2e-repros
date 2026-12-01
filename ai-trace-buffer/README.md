# --ai-trace writes a Buffer as a byte array

A project tool (`defineTool`) returns `Buffer.from('API_TOKEN=sk-test-123456')`, and `sk-test-123456` is a configured secret. A scripted `MockLanguageModelV4` calls the tool, then completes the step, so no key is needed.

1. `npm install`
2. `npx e2e run --ai-trace`
3. `node check-trace.mjs`

Expected: `step output as "[binary 24 bytes omitted]": 1`, as for a `Uint8Array`.

Actual (e2e 0.26.0): `step output as a byte array: 1`. The step's `output` in `.e2e/ai-trace.json` is `{"type":"Buffer","data":[65,80,73,95,...]}`, the secret's bytes included.
