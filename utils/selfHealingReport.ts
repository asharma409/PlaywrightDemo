import * as fs from 'fs';
import * as path from 'path';
import type { HealingEvent } from './healingLogger';
import { buildHealingSummary } from './selfHealingReportFormatter';

export function writeHealingReport(events: HealingEvent[], outputDir = 'test-results/self-healing', testName = 'unknown-test') {
  const resolvedDir = path.resolve(outputDir);
  fs.mkdirSync(resolvedDir, { recursive: true });

  const summary = buildHealingSummary(events, testName);
  const reportPayload = {
    summary,
    events,
  };

  const reportPath = path.join(resolvedDir, 'self-healing-events.json');
  fs.writeFileSync(reportPath, JSON.stringify(reportPayload, null, 2));
  return reportPath;
}
