# Test Plan
**Objective:** verify the critical journeys of automationexercise.com through API and UI.

**In scope:** catalogue and account APIs, login, signup validation, logout, search, cart, checkout.
**Out of scope:** real payments, load and penetration testing, full accessibility audit.

**Approach:** risk-based; API tests for fast checks and test data setup, UI tests for user journeys.
Each test creates and deletes its own user, so tests are independent.

**Environment:** live public site; API, Chromium, Firefox, WebKit.

**Entry:** site reachable. **Exit:** all smoke tests pass, 95% of all tests pass, no open High defects.

**Risks:** third-party site changes or downtime (retries, traces); ads (blocked in tests).

**Deliverables:** test cases and traceability, automated suite, HTML/JUnit reports, bug and summary reports.
