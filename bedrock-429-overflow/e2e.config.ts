import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { createAmazonBedrock } from '@ai-sdk/amazon-bedrock';

// Answers every call the way Bedrock answers a token-rate throttle: 429, the
// exception name only in the x-amzn-errortype header. No AWS account needed.
const bedrock = createAmazonBedrock({
  region: 'us-east-1',
  accessKeyId: 'AKIDEXAMPLE',
  secretAccessKey: 'example',
  fetch: async () =>
    new Response(JSON.stringify({ message: 'Too many tokens, please wait before trying again.' }), {
      status: 429,
      headers: {
        'content-type': 'application/json',
        'x-amzn-errortype': 'ThrottlingException:http://internal.amazon.com/coral/com.amazon.bedrock/',
      },
    }),
});

export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [
    {
      name: 'web',
      engine: web(),
      app: { url: 'http://127.0.0.1:4318', command: { executable: 'node', args: ['server.mjs'], env: { PORT: '4318' } } },
    },
  ],
  agents: { default: { model: bedrock('anthropic.claude-sonnet-4-5-20250929-v1:0') } },
} satisfies E2EConfig;
