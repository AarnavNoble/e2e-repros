import { test } from 'e2e';

test('a tool returns a Buffer', async ({ app, agent }) => {
  await app.open();
  await agent.act('read the env file');
});
