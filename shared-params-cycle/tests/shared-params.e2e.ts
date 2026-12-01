import { test } from 'e2e';

test('one address for billing and shipping', async ({ agent }) => {
  const address = { street: '1 Main St', city: 'Springfield' };
  const result = await agent.act('fill billing with {billing} and shipping with {shipping}', {
    params: { billing: address, shipping: address },
  });
  console.log(result.summary);
});
