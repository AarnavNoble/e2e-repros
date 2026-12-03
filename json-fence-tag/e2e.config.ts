import type { E2EConfig, StepExecutor } from 'e2e';
import { web } from '@e2e-dev/web';

// Answers every judgment "holds", in a code fence tagged FENCE_TAG (default JSON).
const fenced: StepExecutor = {
  name: 'fenced-answer',
  version: '1',
  cache: 'off',
  async runStep() {
    return { status: 'passed', summary: 'unused' };
  },
  async answer() {
    const reply = { protocolVersion: 'agent-judgment-2', verdict: 'holds', explanation: 'the page is there' };
    return { text: '```' + (process.env.FENCE_TAG ?? 'JSON') + '\n' + JSON.stringify(reply) + '\n```' };
  },
};

export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [{ name: 'web', engine: web(), app: { url: 'https://example.com' } }],
  agents: { default: { executor: fenced } },
} satisfies E2EConfig;
