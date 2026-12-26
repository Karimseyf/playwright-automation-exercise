import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { User } from '../data/user';

/** The API answers HTTP 200 and puts the real status in `responseCode`. */
export async function body(res: APIResponse) {
  expect(res.ok()).toBeTruthy();
  return JSON.parse(await res.text());
}

export class AccountApi {
  constructor(private readonly request: APIRequestContext) {}

  async create(user: User) {
    return body(await this.request.post('/api/createAccount', { form: user }));
  }

  async verify(email: string, password: string) {
    return body(await this.request.post('/api/verifyLogin', { form: { email, password } }));
  }

  async remove({ email, password }: User) {
    return body(await this.request.delete('/api/deleteAccount', { form: { email, password } }));
  }
}
