import { test, expect } from '../../src/fixtures/test';
import { body } from '../../src/api/AccountApi';
import { newUser } from '../../src/data/user';

test('TC-001 products list is returned @smoke', async ({ request }) => {
  const json = await body(await request.get('/api/productsList'));
  expect(json.responseCode).toBe(200);
  expect(json.products.length).toBeGreaterThan(0);
  expect(json.products[0]).toEqual(expect.objectContaining({ id: expect.any(Number), name: expect.any(String) }));
});

test('TC-002 brands list is returned', async ({ request }) => {
  const json = await body(await request.get('/api/brandsList'));
  expect(json.responseCode).toBe(200);
  expect(json.brands.length).toBeGreaterThan(0);
});

test('TC-003 POST on products list is not allowed', async ({ request }) => {
  const json = await body(await request.post('/api/productsList'));
  expect(json.responseCode).toBe(405);
});

test('TC-004 search without a term is a bad request', async ({ request }) => {
  const json = await body(await request.post('/api/searchProduct'));
  expect(json.responseCode).toBe(400);
});

test('TC-005 valid credentials are verified @smoke', async ({ accountApi, account }) => {
  const json = await accountApi.verify(account.email, account.password);
  expect(json.responseCode).toBe(200);
});

test('TC-006 unknown user is not found', async ({ accountApi }) => {
  const user = newUser();
  const json = await accountApi.verify(user.email, user.password);
  expect(json.responseCode).toBe(404);
});
