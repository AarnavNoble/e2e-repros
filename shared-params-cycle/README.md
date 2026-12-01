# Shared object under two params keys fails as a cycle

A custom executor echoes the step's params back, so no model or key is needed. The test opens https://example.com.

1. `npm install`
2. `npx e2e run`

Expected: the test passes and prints both keys.

Actual (e2e 0.26.0): `INVALID_ARGUMENT: agent.act params contains a cycle`.
