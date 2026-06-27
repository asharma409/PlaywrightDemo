export interface HealingEvent {
  type: 'selector-healed';
  actionName: string;
  pageName: string;
  userIntent: string;
  fallbackReason: string;
  severity: 'info' | 'warning' | 'critical';
  target: string;
  from: string;
  to: string;
  confidence: number;
  timestamp: string;
}

import { writeHealingReport } from './selfHealingReport';

export class HealingLogger {
  private events: HealingEvent[] = [];

  record(event: HealingEvent): void {
    this.events.push(event);
    const businessMessage = `Recovered UI interaction for ${event.target} using a resilient selector fallback.`;
    console.log(`[self-healing] ${businessMessage}`);
    writeHealingReport(this.events, 'test-results/self-healing');
  }

  getEvents(): HealingEvent[] {
    return [...this.events];
  }

  clear(): void {
    this.events = [];
  }
}
