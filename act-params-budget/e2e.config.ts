import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { MockLanguageModelV4 } from 'ai/test';

const MAX_INPUT_TOKENS = 20_000;

type Part = { type: string; text?: string };
const text = (content: string | Part[]) =>
  typeof content === 'string' ? content : content.map((part) => part.text ?? '').join('');

// Scripted model, no key: logs the size of each request, then completes the step.
const model = new MockLanguageModelV4({
  doGenerate: async ({ prompt }) => {
    const messages = prompt as unknown as { role: string; content: string | Part[] }[];
    const bytes = messages.reduce((sum, message) => sum + Buffer.byteLength(text(message.content)), 0);
    const opening = text(messages.find((message) => message.role === 'user')!.content);
    const kind = opening.includes('Step parameters') ? '6,000-char param      ' : opening.includes('yyyy') ? '6,000-char instruction' : 'short instruction     ';
    console.log(`${kind}  request ${bytes} bytes (maxInputTokens ${MAX_INPUT_TOKENS})`);
    return {
      content: [{ type: 'tool-call', toolCallId: 'done', toolName: 'complete_step', input: JSON.stringify({ status: 'passed', summary: 'read the rows' }) }],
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
      app: { url: 'http://127.0.0.1:4320', command: { executable: 'node', args: ['server.mjs'], env: { PORT: '4320' } } },
    },
  ],
  agents: { default: { model, maxInputTokens: MAX_INPUT_TOKENS } },
} satisfies E2EConfig;
