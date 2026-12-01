# e2e repros

Minimal reproductions for bugs reported to [e2e-inc/e2e](https://github.com/e2e-inc/e2e). Each folder is a standalone project pinned to the published version that has the bug; its README has the steps and the expected vs actual output. None needs an API key.

| Folder | Bug |
|---|---|
| [shared-params-cycle](shared-params-cycle) | The same object under two `params` keys fails as "params contains a cycle" |
| [bedrock-429-overflow](bedrock-429-overflow) | A Bedrock 429 throttle is classified as `CONTEXT_OVERFLOW` |
| [ai-trace-buffer](ai-trace-buffer) | `--ai-trace` writes a Node Buffer tool result as a byte array |
