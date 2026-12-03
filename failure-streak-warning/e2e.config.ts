import type { E2EConfig } from 'e2e';
import { defineTool } from 'e2e/agent';
import { web } from '@e2e-dev/web';
import { jsonSchema, tool } from 'ai';
import { MockLanguageModelV4 } from 'ai/test';

const boom = defineTool(
  tool({
    description: 'Always fails',
    inputSchema: jsonSchema({ type: 'object', properties: { attempt: { type: 'number' } } }),
    execute: async () => {
      throw new Error('boom');
    },
  }),
  { mutates: false },
);
const peek = defineTool(
  tool({ description: 'Always works', inputSchema: jsonSchema({ type: 'object', properties: {} }), execute: async () => 'looked' }),
  { mutates: false },
);

type Part = { type: string; text?: string };
const text = (content: string | Part[]) =>
  typeof content === 'string' ? content : content.map((part) => part.text ?? '').join('');

// Scripted model, no key. Turns 1-3 boom fails, 4 peek works, 5-7 boom fails, 8 completes.
// Before each turn it prints whether the loop just sent the failure-streak warning.
let turn = 0;
let userMessages = 1;
const model = new MockLanguageModelV4({
  doGenerate: async ({ prompt }) => {
    turn += 1;
    const users = (prompt as unknown as { role: string; content: string | Part[] }[]).filter((m) => m.role === 'user');
    const warned = users.length > userMessages && text(users.at(-1)!.content).includes('the last 3 actions failed in a row');
    userMessages = users.length;
    const [toolName, input] =
      turn === 4 ? ['peek', {}] : turn <= 7 ? ['boom', { attempt: turn }] : ['complete_step', { status: 'passed', summary: 'done' }];
    console.log(`turn ${turn}: ${String(toolName).padEnd(13)} warning before this turn: ${warned ? 'yes' : 'no'}`);
    return {
      content: [{ type: 'tool-call', toolCallId: `call_${turn}`, toolName, input: JSON.stringify(input) }],
      finishReason: { unified: 'tool-calls', raw: 'tool_use' },
      usage: { inputTokens: { total: 100, noCache: 100, cacheRead: 0, cacheWrite: 0 }, outputTokens: { total: 20, text: 20, reasoning: 0 }, totalTokens: 120 },
      warnings: [],
    };
  },
});

export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [
    {
      name: 'web',
      engine: web(),
      app: { url: 'http://127.0.0.1:4321', command: { executable: 'node', args: ['server.mjs'], env: { PORT: '4321' } } },
    },
  ],
  agents: { default: { model, tools: { boom, peek } } },
} satisfies E2EConfig;
