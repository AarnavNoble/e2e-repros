# act params not counted in the observation budget

A local page with 600 rows, `maxInputTokens: 20_000`, and a scripted `MockLanguageModelV4` that prints the bytes of each request (system + messages) and completes the step. Three act steps: a short instruction, the same instruction plus 6,000 characters, and the short instruction with a 6,000-character param.

1. `npm install`
2. `npx e2e run`

Expected: the param step's request stays under 20,000 bytes, like the long-instruction step (the screen is cut to make room).

Actual (e2e 0.26.0): `6,000-char param  request 24631 bytes (maxInputTokens 20000)`, against 18,596 for the long instruction. The screen is sent whole.
