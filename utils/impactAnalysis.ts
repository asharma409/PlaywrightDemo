export interface ImpactAnalysis {
  impactedTests: string[];
  affectedAreas: string[];
  rationale: string;
}

export function analyzeImpact(changedFiles: string[]): ImpactAnalysis {
  const impactedTests = changedFiles.filter((file) => file.includes('tests/') || file.includes('pages/'));
  const affectedAreas = changedFiles
    .map((file) => file.toLowerCase())
    .filter((file) => file.includes('login'))
    .map(() => 'login');

  return {
    impactedTests,
    affectedAreas: affectedAreas.length > 0 ? affectedAreas : ['core-ui'],
    rationale: 'Files matching login-related UI areas were detected, so the login flow should be revalidated.',
  };
}
