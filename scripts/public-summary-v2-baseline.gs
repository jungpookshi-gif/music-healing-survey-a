/**
 * Baseline-only V2 response. The caller supplies the existing V1 response,
 * so this route cannot disclose a new count, cross-tab or finer precision.
 * Wire it only to the public-stats-v2 GET route after rehearsal.
 */
function publicV2BaselineResponse_(publishedResponse) {
  const published = JSON.parse(publishedResponse.getContent());
  if (published.ok !== true || published.schema !== 'music-healing-dna.public-summary.v1') {
    throw new Error('Public baseline unavailable');
  }
  const pickBands = rows => rows.map(({from,to,percent}) => ({from,to,percent}));
  const baseline = {
    ok:true,
    schema:'music-healing-dna.public-summary.v1',
    ready:published.ready,
    sample:published.sample,
    batch:published.batch,
    stress:pickBands(published.stress),
    minutes:pickBands(published.minutes),
    genres:published.genres.map(({key,percent}) => ({key,percent})),
    correlation:published.correlation,
  };
  const keys = ['stress','stressBands','minutes','genre','purpose','frequency','generation','flow','resonance',
    'culture','gender','status','frequencyStress','emotionalFlow','emotion','correlation'];
  const body = {
    ok:true,schema:'music-healing-dna.public-summary.v2',ready:baseline.ready,sample:baseline.sample,
    panels:Object.fromEntries(keys.map(key => [key,null])),
    baseline,
  };
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
