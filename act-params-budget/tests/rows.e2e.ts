import { test } from 'e2e';

const filler = 'y'.repeat(6_000);

test('params count toward the screen budget', async ({ app, agent }) => {
  await app.open();
  await agent.act('read the rows');
  await agent.act(`read the rows ${filler}`);
  await agent.act('read the rows', { params: { note: filler } });
});
