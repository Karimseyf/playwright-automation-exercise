import { randomUUID } from 'crypto';

/** A unique, disposable user per test so tests never collide. */
export function newUser() {
  return {
    name: 'QA Tester',
    email: `qa.${randomUUID()}@example.com`,
    password: 'Valid123!',
    title: 'Mr', birth_date: '1', birth_month: '1', birth_year: '1995',
    firstname: 'QA', lastname: 'Tester', company: 'Test Co',
    address1: '1 Test Street', address2: '', country: 'Canada',
    zipcode: '12345', state: 'Ontario', city: 'Toronto', mobile_number: '0000000000',
  };
}
export type User = ReturnType<typeof newUser>;
