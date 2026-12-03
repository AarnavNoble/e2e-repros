import { test } from 'e2e';

test('two failure streaks in one step', async ({ app, agent }) => {
  await app.open();
  await agent.act('try boom until it works');
});
