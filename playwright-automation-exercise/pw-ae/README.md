# Playwright Automation: Automation Exercise (UI + API)

End-to-end test framework for [automationexercise.com](https://automationexercise.com) in TypeScript.

## Testing life cycle
| Phase | Deliverable |
|-------|-------------|
| Requirements and traceability | `docs/01-requirements.md` |
| Planning | `docs/02-test-plan.md` |
| Design | `docs/03-test-cases.xlsx` |
| Execution | `tests/`, GitHub Actions, HTML report |
| Defects | `docs/05-bug-report-template.md` |
| Closure | `docs/04-test-summary-report.md` |

## What this project does
It automates API and UI checks for an online shop, from account login to placing an order.

## Automated scenarios (14)
| ID | Area | Scenario | Expected result |
|----|------|----------|-----------------|
| TC-001 | API | Get products list | Products returned |
| TC-002 | API | Get brands list | Brands returned |
| TC-003 | API | POST on products list | Method not allowed (405) |
| TC-004 | API | Search without a term | Bad request (400) |
| TC-005 | API | Verify valid login | User exists (200) |
| TC-006 | API | Verify unknown user | Not found (404) |
| TC-007 | UI | Valid login | "Logged in as" shown |
| TC-008 | UI | Wrong password | Error message |
| TC-009 | UI | Sign up with existing email | Error message |
| TC-010 | UI | Logout | Back to login page |
| TC-011 | UI | Search products | Results shown |
| TC-012 | UI | Add 4 items to cart | Quantity is 4 |
| TC-013 | UI | Remove from cart | Cart is empty |
| TC-014 | UI | Complete an order | Order placed |

## Design
Page Objects, fixtures, API-based test data with cleanup, unique users, no hard waits, ads blocked.

## Run
Requires Node.js 22+.
```bash
npm ci
npx playwright install --with-deps
npm test
npm run test:smoke
npm run report
```
