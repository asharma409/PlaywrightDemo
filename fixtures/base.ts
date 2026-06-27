import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LoginUser, buildLoginUser, ScenarioPlan, generateLoginScenario } from '../utils/testDataFactory';

type FrameworkFixtures = {
  loginPage: LoginPage;
  loginUser: LoginUser;
  scenario: ScenarioPlan;
};

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  loginUser: async ({}, use) => {
    await use(buildLoginUser());
  },
  scenario: async ({}, use) => {
    await use(generateLoginScenario('successful-login'));
  },
});

export { expect };
