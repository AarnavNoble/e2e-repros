import { test } from 'e2e';

test('waitFor reads a fenced answer', async ({ app, agent }) => {
  await app.open();
  await agent.waitFor('the page has loaded', { timeout: 5_000 });
});
