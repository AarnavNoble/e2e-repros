import type { E2EConfig, StepExecutor } from 'e2e';
import { web } from '@e2e-dev/web';

// Echoes the step's params back, so no model or key is needed.
const echo: StepExecutor = {
  name: 'echo-params',
  version: '1',
  cache: 'off',
  async runStep(context) {
    return { status: 'passed', summary: JSON.stringify(context.step.params) };
  },
};

export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [{ name: 'web', engine: web(), app: { url: 'https://example.com' } }],
  agents: { default: { executor: echo } },
} satisfies E2EConfig;
