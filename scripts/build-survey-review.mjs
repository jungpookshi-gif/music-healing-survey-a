import {pathToFileURL} from 'node:url';
import {reviewDistributions, reviewFlowAxes, reviewGenreChoices, reviewMatrices,
  reviewProfile, reviewPurposeChoices} from '../story/review-profile.js';
import {validateV2, v2Schema} from '../story/public-summary-v2.js';

const coreFields = ['id','received_at','submitted_at','language','schema','consent','age','gender',
  'culture','status','listen_min','stress_frequency','stress_genre','purpose','genre_like','stress_week'];
const dimensions = ['relax','focus','energy','release','mood','comfort'];
const emotionFields = [...dimensions.map(key => 'emotion_' + key), 'emotion_module_status'];
const protocols = new Set(['music-healing-survey-a/v2', 'music-healing-survey-a/v3']);
const minimum = {sample:30, group:10, cell:5};
const countBatch = n => Math.floor(n/5)*5;
const percent = (count, total) => Math.round(count/total*20)*5;
const inRange = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;

function validateTable(table, fields) {
  if (!Array.isArray(table) || !Array.isArray(table[0]) || table[0].length !== fields.length
    || !fields.every((key, index) => table[0][index] === key)
    || !table.slice(1).every(row => Array.isArray(row) && row.length <= fields.length)) {
    throw new Error('Unexpected survey columns');
  }
}

function referenceRows(core, emotion) {
  validateTable(core,coreFields);
  validateTable(emotion,emotionFields);
  if (emotion.length > core.length) throw new Error('Survey ranges do not align');
  const ids = new Map();
  for (const [id] of core.slice(1)) ids.set(id,(ids.get(id) ?? 0)+1);
  return core.slice(1).flatMap((values, i) => {
    const row = Object.fromEntries(coreFields.map((field, j) => [field,values[j]]));
    if (typeof row.id !== 'string' || !row.id.trim() || ids.get(row.id) !== 1
        || row.consent !== true || !protocols.has(row.schema)) return [];
    const extra = emotion[i+1] ?? [];
    return [{...row,...Object.fromEntries(emotionFields.map((field,j) => [field,extra[j]]))}];
  });
}

function classify(row) {
  const age = inRange(row.age,18,65) ? row.age < 25 ? '18–24' : '25–65' : null;
  const stress = inRange(row.stress_week,0,10) ? row.stress_week : null;
  const minutes = inRange(row.listen_min,0,1440) ? row.listen_min : null;
  const genre = reviewGenreChoices.includes(row.stress_genre) ? row.stress_genre : null;
  const purpose = reviewPurposeChoices.includes(row.purpose) ? row.purpose : null;
  const gender = ['female','male'].includes(row.gender) ? row.gender : null;
  const culture = ['kr','vn'].includes(row.culture) ? row.culture : null;
  const work = ['work','both'].includes(row.status) ? 'paidWork'
    : ['student','neither'].includes(row.status) ? 'noPaidWork' : null;
  const freq = row.stress_frequency;
  const frequency = ['never','rarely'].includes(freq) ? 'neverOrRarely'
    : ['often','always'].includes(freq) ? 'oftenOrAlways' : freq === 'sometimes' ? freq : null;
  return {
    age, stress, minutes, genre, purpose, gender, culture, work, frequency,
    stressBand:stress === null ? null : stress <= 3 ? '0–3' : stress <= 6 ? '4–6' : '7–10',
    broaderStress:stress === null ? null : stress <= 6 ? '0–6' : '7–10',
    minuteBand:minutes === null ? null : minutes <= 30 ? '0–30' : minutes <= 60 ? '31–60'
      : minutes <= 120 ? '61–120' : '121–1440',
    broaderMinutes:minutes === null ? null : minutes <= 60 ? '0–60' : '61–1440',
    genreGroup:genre === null ? null : ['classical_piano','ballad'].includes(genre) ? 'pianoBallad' : 'otherGenres',
    purposeGroup:purpose === null || purpose === 'none' ? null
      : ['destress','sleep'].includes(purpose) ? 'destressOrSleep' : 'otherListeningPurposes',
    frequencyGroup:frequency === null || frequency === 'oftenOrAlways' ? frequency : 'upToSometimes',
    scores:row.emotion_module_status === 'complete' ? dimensions.map(key => row['emotion_'+key]) : [],
    receivedAt:row.received_at,
  };
}

function distribution(rows, field, labels, pool = false) {
  const counts = labels.map(label => ({label,count:rows.filter(row => row[field] === label).length}));
  const n = counts.reduce((sum,row) => sum+row.count,0);
  if (n < minimum.sample) return null;
  let visible = counts;
  if (pool) {
    visible = counts.filter(row => row.count >= minimum.cell).sort((a,b) => b.count-a.count);
    let pooled = n-visible.reduce((sum,row) => sum+row.count,0);
    if (pooled && pooled < minimum.cell && visible.length) pooled += visible.pop().count;
    if (pooled) visible.push({label:'pooled',count:pooled});
  }
  if (visible.length < 2 || visible.some(row => row.count < minimum.cell)) return null;
  return {sample:countBatch(n),rows:visible.map(({label,count}) => ({label,percent:percent(count,n)}))};
}

function matrix(rows, leftField, rightField, [left, right]) {
  const byGroup = left.map(label => {
    const eligible = rows.filter(row => row[leftField] === label && right.includes(row[rightField]));
    return {label,n:eligible.length,counts:right.map(value => eligible.filter(row => row[rightField] === value).length)};
  });
  if (byGroup.reduce((sum,row) => sum+row.n,0) < minimum.sample
    || byGroup.some(row => row.n < minimum.group || row.counts.some(count => count < minimum.cell))) return null;
  return {rows:byGroup.map(({label,n,counts}) => ({label,sample:countBatch(n),
    values:right.map((label,i) => ({label,percent:percent(counts[i],n)})),
  }))};
}

function emotionalFlow(rows) {
  const [stress,genres,purposes] = reviewFlowAxes;
  const counts = stress.flatMap(stress => genres.flatMap(genre => purposes.map(purpose => ({stress,genre,purpose,
    count:rows.filter(row => row.broaderStress === stress && row.genreGroup === genre && row.purposeGroup === purpose).length,
  }))));
  // Zero means no matching response. A rare observed path suppresses the whole table.
  if (rows.length < minimum.sample || counts.some(({count}) => count > 0
      && (count < minimum.cell || percent(count,rows.length) === 0))) return null;
  return {sample:countBatch(rows.length),rows:counts.map(({count,...labels}) => ({...labels,percent:percent(count,rows.length)}))};
}

function emotion(rows) {
  const eligible = rows.filter(row => row.scores.length === dimensions.length && row.scores.every(score => inRange(score,0,10)));
  if (eligible.length < minimum.sample) return null;
  return {sample:countBatch(eligible.length),rows:dimensions.map((label,i) => ({label,
    mean:Math.round(eligible.reduce((sum,row) => sum+row.scores[i],0)/eligible.length*10)/10,
  }))};
}

function ranks(values) {
  const result = new Array(values.length);
  const order = values.map((value,index) => ({value,index})).sort((a,b) => a.value-b.value);
  for (let start = 0; start < order.length;) {
    let end = start+1;
    while (end < order.length && order[end].value === order[start].value) end++;
    for (let i = start; i < end; i++) result[order[i].index] = (start + 1 + end)/2;
    start = end;
  }
  return result;
}

function correlation(rows) {
  const pairs = rows.filter(row => row.minutes !== null && row.stress !== null);
  if (pairs.length < minimum.sample) return null;
  const a = ranks(pairs.map(row => row.minutes));
  const b = ranks(pairs.map(row => row.stress));
  const center = (pairs.length+1)/2;
  const variance = ranks => ranks.reduce((sum,rank) => sum+(rank-center)**2,0);
  const scale = Math.sqrt(variance(a)*variance(b));
  if (!scale) return null;
  const covariance = a.reduce((sum,rank,i) => sum+(rank-center)*(b[i]-center),0);
  return {sample:countBatch(pairs.length),rho:Math.round(covariance/scale*100)/100 || 0};
}

function period(rows) {
  const months = new Map();
  for (const {receivedAt} of rows) {
    if (typeof receivedAt !== 'string' || !Number.isFinite(Date.parse(receivedAt))) continue;
    const month = new Date(receivedAt).toISOString().slice(0,7);
    months.set(month,(months.get(month) ?? 0)+1);
  }
  const keys = [...months.keys()].sort();
  const startMonth = keys[0], endMonth = keys.at(-1);
  return months.get(startMonth) >= minimum.cell && months.get(endMonth) >= minimum.cell
    ? {period:{startMonth,endMonth}} : {};
}

export function buildSurveyReview({core,emotion:emotionTable,sourceModifiedAt}, now = new Date()) {
  if (typeof sourceModifiedAt !== 'string' || !Number.isFinite(Date.parse(sourceModifiedAt))) {
    throw new Error('Missing source timestamp');
  }
  const rows = referenceRows(core,emotionTable).map(classify);
  // Compute both projections from the same complete records, before any rounding.
  const jointRows = rows.filter(row => row.broaderStress && row.genreGroup && row.purposeGroup);
  const distrib = (key, field) => distribution(rows,field,reviewDistributions[key]);
  const cross = (key, left, right, cohort = rows) => matrix(cohort,left,right,reviewMatrices[key]);
  const panels = {
    stress:null,
    stressBands:distrib('stressBands','stressBand'),
    minutes:distribution(rows,'minuteBand',['0–30','31–60','61–120','121–1440']),
    genre:distribution(rows,'genre',reviewGenreChoices,true),
    purpose:distribution(rows,'purpose',reviewPurposeChoices,true),
    frequency:distrib('frequency','frequency'),
    generation:cross('generation','age','broaderStress'),
    flow:null,
    resonance:cross('resonance','genreGroup','purposeGroup',jointRows),
    culture:cross('culture','culture','genreGroup'),
    gender:cross('gender','gender','broaderStress'),
    status:cross('status','work','broaderStress'),
    frequencyStress:cross('frequencyStress','frequencyGroup','broaderStress'),
    durationStress:cross('durationStress','broaderMinutes','broaderStress'),
    ageOverview:distrib('ageOverview','age'),
    genderOverview:distrib('genderOverview','gender'),
    cultureOverview:distrib('cultureOverview','culture'),
    statusOverview:distrib('statusOverview','work'),
    emotionalFlow:emotionalFlow(jointRows),
    emotion:emotion(rows),
    correlation:correlation(rows),
  };
  const ready = rows.length >= minimum.sample;
  const payload = {ok:true,schema:v2Schema,profile:reviewProfile,ready,sample:ready?countBatch(rows.length):0,
    sourceModifiedAt:new Date(sourceModifiedAt).toISOString(),generatedAt:now.toISOString(),
    ...(ready ? period(rows) : {}),
    panels:ready ? panels : Object.fromEntries(Object.keys(panels).map(key => [key,null])),
  };
  if (!validateV2(payload,{review:true})) throw new Error('Unexpected survey aggregate');
  return payload;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.stdin.setEncoding('utf8');
    let input = '';
    for await (const chunk of process.stdin) input += chunk;
    // The caller uses a private destination and supplies only the reviewed Sheet ranges.
    process.stdout.write(JSON.stringify(buildSurveyReview(JSON.parse(input)))+'\n');
  } catch {
    console.error('Could not compile the survey review from the supplied ranges.');
    process.exitCode = 1;
  }
}
