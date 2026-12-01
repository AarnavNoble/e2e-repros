import { test } from 'e2e';

test('a throttled model call', async ({ app, agent }) => {
  await app.open();
  await agent.act('click Save');
});
