import { Page } from '@playwright/test';
import { HealingLogger } from './healingLogger';

export interface HeuristicCandidate {
  selector: string;
  confidence: number;
  type: 'role' | 'placeholder' | 'css' | 'text' | 'label';
}

export interface AdaptiveSelectorOptions {
  name: string;
  role?: string;
  type?: 'textbox' | 'button' | 'link' | 'checkbox' | 'textbox';
}

const healingLogger = new HealingLogger();

export function getHealingLogger(): HealingLogger {
  return healingLogger;
}

export function buildAdaptiveSelectorCandidates(name: string, type: AdaptiveSelectorOptions['type'] = 'textbox'): HeuristicCandidate[] {
  const normalizedName = name.trim();
  const role = type === 'button' ? 'button' : type === 'link' ? 'link' : 'textbox';

  return [
    {
      selector: `role=${role}[name="${normalizedName}"]`,
      confidence: 0.95,
      type: 'role',
    },
    {
      selector: `input[placeholder="${normalizedName}"]`,
      confidence: 0.9,
      type: 'placeholder',
    },
    {
      selector: `input[aria-label="${normalizedName}"]`,
      confidence: 0.9,
      type: 'label',
    },
    {
      selector: `#${normalizedName.toLowerCase().replace(/\s+/g, '-')}`,
      confidence: 0.7,
      type: 'css',
    },
    {
      selector: `text=${normalizedName}`,
      confidence: 0.6,
      type: 'text',
    },
  ];
}

export async function findFirstMatchingLocator(page: Page, candidates: HeuristicCandidate[]): Promise<HeuristicCandidate | null> {
  for (const candidate of candidates) {
    try {
      let locator;
      if (candidate.type === 'role') {
        const roleName = candidate.selector.split('=')[1].split('[')[0] as 'button' | 'textbox' | 'link';
        const name = candidate.selector.match(/name="([^"]+)"/)?.[1];
        locator = page.getByRole(roleName, name ? { name } : undefined);
      } else if (candidate.type === 'placeholder') {
        locator = page.getByPlaceholder(candidate.selector.match(/placeholder="([^"]+)"/)?.[1] ?? '');
      } else if (candidate.type === 'label') {
        locator = page.getByLabel(candidate.selector.match(/aria-label="([^"]+)"/)?.[1] ?? '');
      } else if (candidate.type === 'text') {
        locator = page.getByText(candidate.selector.replace('text=', ''));
      } else {
        locator = page.locator(candidate.selector);
      }

      for (let attempt = 0; attempt < 5; attempt++) {
        if (await locator.count()) {
          healingLogger.record({
            type: 'selector-healed',
            actionName: 'resolve-selector',
            pageName: 'AccelQ login',
            userIntent: 'Complete login flow',
            fallbackReason: 'Primary selector was unavailable or changed; resilient fallback resolved the element.',
            severity: candidate.confidence >= 0.9 ? 'info' : 'warning',
            target: candidate.selector,
            from: candidate.selector,
            to: candidate.selector,
            confidence: candidate.confidence,
            timestamp: new Date().toISOString(),
          });
          return candidate;
        }
        await page.waitForTimeout(250);
      }
    } catch {
      // Ignore invalid selectors and continue
    }
  }

  return null;
}

export async function withAdaptiveSelector<T>(page: Page, name: string, action: (selector: string) => Promise<T>, type: AdaptiveSelectorOptions['type'] = 'textbox'): Promise<T> {
  const candidates = buildAdaptiveSelectorCandidates(name, type);
  const matched = await findFirstMatchingLocator(page, candidates);

  if (!matched) {
    throw new Error(`Unable to resolve an adaptive selector for ${name}`);
  }

  return action(matched.selector);
}
