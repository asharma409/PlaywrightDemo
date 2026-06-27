import { generateLoginScenario } from './testDataFactory';

export function createScenarioFromIntent(intent: string) {
  if (intent.toLowerCase().includes('login')) {
    return generateLoginScenario(intent);
  }

  return {
    name: intent,
    steps: ['Open the target page'],
    expected: ['The page loads successfully'],
  };
}
