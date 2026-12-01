# Bedrock 429 classified as CONTEXT_OVERFLOW

The agent's model is `@ai-sdk/amazon-bedrock` with a `fetch` that answers every call the way Bedrock answers a token-rate throttle: HTTP 429, body `{"message":"Too many tokens, please wait before trying again."}`, `x-amzn-errortype: ThrottlingException`. No AWS account or network needed.

1. `npm install`
2. `npx e2e run` (takes about a minute while the AI SDK retries the 429)

Expected: the step fails with `MODEL_PROVIDER_FAILED: the model provider failed: Too many tokens, please wait before trying again.`

Actual (e2e 0.26.0): `CONTEXT_OVERFLOW: the model request exceeded the context window and the step history had nothing left to shrink: Too many tokens, please wait before trying again.`
