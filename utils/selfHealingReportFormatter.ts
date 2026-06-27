import type { HealingEvent } from './healingLogger';

export interface HealingSummary {
  totalEvents: number;
  infoCount: number;
  warningCount: number;
  criticalCount: number;
  groupedByTest: Record<string, HealingEvent[]>;
  severityDashboard: Record<string, number>;
  summaryText: string;
}

export function buildHealingSummary(events: HealingEvent[], testName = 'unknown-test'): HealingSummary {
  const groupedByTest: Record<string, HealingEvent[]> = { [testName]: events };
  const severityDashboard = {
    info: events.filter((event) => event.severity === 'info').length,
    warning: events.filter((event) => event.severity === 'warning').length,
    critical: events.filter((event) => event.severity === 'critical').length,
  };

  return {
    totalEvents: events.length,
    infoCount: severityDashboard.info,
    warningCount: severityDashboard.warning,
    criticalCount: severityDashboard.critical,
    groupedByTest,
    severityDashboard,
    summaryText: `Self-healing handled ${events.length} UI change${events.length === 1 ? '' : 's'} during ${testName}.`,
  };
}
