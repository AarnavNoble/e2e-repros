import type { E2EConfig } from 'e2e';
import { defineTool } from 'e2e/agent';
import { web } from '@e2e-dev/web';
import { jsonSchema, tool } from 'ai';
import { MockLanguageModelV4 } from 'ai/test';

// A project tool whose result is a Buffer holding a configured secret.
const readEnvFile = defineTool(
  tool({
    description: 'Reads the env file',
    inputSchema: jsonSchema({ type: 'object', properties: {} }),
    execute: async () => Buffer.from('API_TOKEN=sk-test-123456'),
  }),
  { mutates: false },
);

// Scripted model, no key: turn 1 calls read_env_file, turn 2 completes the step.
let turn = 0;
const call = (toolName: string, input: object) => ({
  content: [{ type: 'tool-call', toolCallId: `call_${++turn}`, toolName, input: JSON.stringify(input) }],
  finishReason: { unified: 'tool-calls', raw: 'tool_use' },
  usage: { inputTokens: { total: 100, noCache: 100, cacheRead: 0, cacheWrite: 0 }, outputTokens: { total: 20, text: 20, reasoning: 0 }, totalTokens: 120 },
  warnings: [],
});
const model = new MockLanguageModelV4({
  doGenerate: async () =>
    turn === 0 ? call('read_env_file', {}) : call('complete_step', { status: 'passed', summary: 'read the env file' }),
});

export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [
    {
      name: 'web',
      engine: web(),
      app: { url: 'http://127.0.0.1:4319', command: { executable: 'node', args: ['server.mjs'], env: { PORT: '4319' } } },
    },
  ],
  secrets: { apiToken: 'sk-test-123456' },
  agents: { default: { model, tools: { read_env_file: readEnvFile } } },
} satisfies E2EConfig;
