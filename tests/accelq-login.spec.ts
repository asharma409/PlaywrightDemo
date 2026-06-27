import { test, expect } from '@playwright/test';
import { AccelQLoginPage } from '../pages/AccelQLoginPage';
import { accelQLoginTestData } from '../data/accelQTestData';
import { getHealingLogger } from '../utils/selfHealing';
import { writeHealingReport } from '../utils/selfHealingReport';

test.describe('AccelQ login page', () => {
  test('logs in with the provided credentials', async ({ page }, testInfo) => {
    const loginPage = new AccelQLoginPage(page);
    getHealingLogger().clear();

    await loginPage.goto();
    await loginPage.login(accelQLoginTestData.username, accelQLoginTestData.password);

    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).toMatch(accelQLoginTestData.expectedUrlPattern);
    expect(await loginPage.isWelcomeBackVisible()).toBe(true);

    const reportPath = writeHealingReport(getHealingLogger().getEvents(), 'test-results/self-healing', testInfo.title);
    await testInfo.attach('self-healing-events', { path: reportPath, contentType: 'application/json' });
  });
});
