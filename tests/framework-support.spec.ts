import { test, expect } from '@playwright/test';
import { buildLoginUser, generateLoginScenario } from '../utils/testDataFactory';
import { analyzeImpact } from '../utils/impactAnalysis';

test('buildLoginUser returns the default login credentials', () => {
  const user = buildLoginUser();

  expect(user.username).toBe('tomsmith');
  expect(user.password).toBe('SuperSecretPassword!');
});

test('generateLoginScenario returns a structured scenario plan', () => {
  const scenario = generateLoginScenario('successful-login');

  expect(scenario.name).toBe('successful-login');
  expect(scenario.steps).toContain('Open the login page');
  expect(scenario.expected).toContain('User lands on the secure area');
});

test('analyzeImpact maps login-related changes to the login test suite', () => {
  const analysis = analyzeImpact(['pages/LoginPage.ts', 'tests/login.spec.ts']);

  expect(analysis.impactedTests).toContain('tests/login.spec.ts');
  expect(analysis.affectedAreas).toContain('login');
});
