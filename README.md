# Playwright Test Automation Framework (AI-Assisted)

End-to-end browser automation framework built with **Playwright** and **TypeScript**, structured around the **Page Object Model (POM)**, test specifications, and custom **Playwright agents / GitHub workflows** to accelerate test planning, generation, and execution.

## Highlights & Engineering Approach
- **Structured Test Architecture:** Separates reusable page abstractions (`tests/pages/`) from test scenarios (`tests/*.spec.ts`) and test plans (`specs/`).
- **AI-Assisted Authoring with Human Review:** Uses custom Playwright agent definitions (`.github/agents/`) and workflows (`.github/workflows/`) to draft test plans, seed tests, and page objects, followed by manual verification and test execution.
- **Maintainable Selectors & Assertions:** Encapsulates UI interactions and assertions inside Page Objects (`LoginPage`, `InventoryPage`) to keep specs readable and resilient.

## Project Structure
```text
Playwright_Agents/
├── .github/
│   ├── agents/          # Custom Playwright agent definitions
│   └── workflows/         # CI / automation workflows
├── specs/                 # Test plans & specifications (e.g., sauce-demo-core-operations.plan.md)
├── tests/
│   ├── pages/             # Page Object classes (LoginPage.ts, InventoryPage.ts)
│   ├── login.spec.ts      # Positive authentication flow
│   ├── login-invalid.spec.ts # Negative / invalid credential checks
│   └── seed.spec.ts       # Seed / baseline test setup
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts