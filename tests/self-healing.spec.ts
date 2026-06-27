import { test, expect } from '@playwright/test';
import { buildAdaptiveSelectorCandidates, findFirstMatchingLocator } from '../utils/selfHealing';

test('buildAdaptiveSelectorCandidates includes role and placeholder fallbacks', () => {
  const candidates = buildAdaptiveSelectorCandidates('Username', 'textbox');

  expect(candidates.some((candidate) => candidate.type === 'role')).toBe(true);
  expect(candidates.some((candidate) => candidate.type === 'placeholder')).toBe(true);
  expect(candidates.some((candidate) => candidate.type === 'css')).toBe(true);
});

test('findFirstMatchingLocator resolves a textbox by role when the placeholder is absent', async ({ page }) => {
  await page.setContent('<input aria-label="Username" />');

  const candidate = await findFirstMatchingLocator(page, buildAdaptiveSelectorCandidates('Username', 'textbox'));

  expect(candidate).not.toBeNull();
});
