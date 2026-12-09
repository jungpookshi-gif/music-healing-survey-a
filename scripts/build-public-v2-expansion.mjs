import {readFileSync} from 'node:fs';
import {publicExpansionKeys, publicExpansionSampleFloor, validateV2} from '../story/public-summary-v2.js';

const [reviewPath, baselinePath] = process.argv.slice(2);
const review = JSON.parse(readFileSync(reviewPath,'utf8'));
const baseline = JSON.parse(readFileSync(baselinePath,'utf8'));
if (!validateV2(review,{review:true}) || !review.ready || !baseline.ready) {
  throw new Error('An eligible reviewed aggregate and public baseline are required');
}

// Only release independently reviewed marginals once per approved snapshot.
// Exact denominators, missing counts and joint distributions stay in review.
const panels = Object.fromEntries(publicExpansionKeys.map(key => {
  const panel = review.panels[key];
  return [key,panel ? {sample:publicExpansionSampleFloor,rows:panel.rows} : null];
}));
const expandedAt = review.sourceModifiedAt.slice(0,10)+'T00:00:00.000Z';
const merged = {...baseline,expandedAt,panels:{...baseline.panels,...panels}};
if (!validateV2(baseline) || !baseline.baseline || baseline.expandedAt || !validateV2(merged)) {
  throw new Error('Public expansion contract failed');
}
process.stdout.write(JSON.stringify({expandedAt,panels})+'\n');
