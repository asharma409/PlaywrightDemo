# Playwright Automation Framework

This project now includes a lightweight automation framework foundation for:

- Page Object Model (POM)
- Reusable fixtures
- Test data generation
- Impact analysis helpers
- Self-healing selector fallback support
- Scenario generation from intent

## Structure

- pages/: page objects
- fixtures/: reusable fixtures
- utils/: helpers for test data, impact analysis, self-healing, and generation
- tests/: Playwright specs

## Suggested next steps

- Add more page objects for other application areas
- Expand impact analysis to use git diff or CI metadata
- Add richer self-healing selectors based on accessibility roles and labels
- Introduce a centralized reporting layer