import {
  reviewDistributions, reviewFlowAxes, reviewGenreChoices, reviewMatrices, reviewProfile, reviewPurposeChoices,
} from './review-profile.js';
import {validResult} from '../assets/scripts/api/public-summary.js';

export const v2Schema = 'music-healing-dna.public-summary.v2';

const bands = ['1–3', '4–6', '7–10'];
const ageBands = ['18–24', '25–34', '35–65'];
const genres = ['pop','ballad','classical_piano','lofi_ambient','rock_metal','hiphop_rnb','traditional','other','none',
  'jazz_blues','edm_electronic','acoustic_folk','ost_soundtrack'];
const purposes = ['destress','study_work','sleep','commute','entertain','other','none'];
const frequencies = ['never','rarely','sometimes','often','always','no_stress'];
const genreGroups = ['classical_piano','other'];
const purposeGroups = ['sleep','other'];
const dimensions = ['relax','focus','energy','release','mood','comfort'];
const distributions = {
  stress: [1,2,3,4,5,6,7,8,9,10], stressBands: bands,
  minutes: ['0–30','31–60','61–120','121–1440'], genre: genres, purpose: purposes, frequency: frequencies
};
const matrices = {
  generation: [ageBands,bands], flow: [bands,purposeGroups],
  resonance: [genreGroups,purposeGroups], culture: [['kr','vn'],genreGroups],
  gender: [['female','male'],bands], status: [['student','work','both'],bands],
  frequencyStress: [['low','mid','high'],bands]
};
const optionalDistributions = {
  ageOverview:ageBands, genderOverview:['female','male','other'],
  cultureOverview:['kr','vn','other'], statusOverview:['student','work','both','other']
};
const optionalMatrices = {durationStress:[distributions.minutes,bands]};
const panelKeys = [...Object.keys(distributions), ...Object.keys(matrices), 'emotionalFlow','emotion','correlation'];
const optionalPanelKeys = [...Object.keys(optionalDistributions), ...Object.keys(optionalMatrices)];
export const publicExpansionKeys = ['purpose','frequency','ageOverview','genderOverview','cultureOverview','statusOverview','emotion'];
export const publicExpansionSampleFloor = 30;
const triples = ([stressLabels, genreLabels, purposeLabels]) => stressLabels.flatMap(stress =>
  genreLabels.flatMap(genre => purposeLabels.map(purpose => [stress,genre,purpose].join('|'))));
const shape = (value, keys) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value,key));
const sample = (value, min, max = Number.MAX_SAFE_INTEGER) =>
  Number.isSafeInteger(value) && value >= min && value <= max && value % 5 === 0;
const percent = value => sample(value,0,100);
const entries = (rows, labels, identify, valid) => Array.isArray(rows) && rows.length === labels.length
  && new Set(rows.map(row => row && identify(row))).size === labels.length
  && rows.every(row => row && labels.includes(identify(row)) && valid(row));
const isRoundedDistribution = rows => {
  const sum = rows.reduce((total,row) => total + row.percent,0);
  return Math.abs(sum - 100) <= 2.5 * rows.length;
};
const values = (rows, labels) => entries(rows,labels,row => row.label,
  row => shape(row,['label','percent']) && percent(row.percent)) && isRoundedDistribution(rows);
const pooledValues = (rows, choices) => {
  if (!Array.isArray(rows) || rows.length < 2 || rows.length > choices.length + 1) return false;
  const labels = rows.map(row => row?.label);
  return labels.every(label => label === 'pooled' || choices.includes(label)) && values(rows,labels);
};
const decimals = (value, factor) => Number.isFinite(value) && Math.round(value * factor) / factor === value;
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)
  && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString() === value;

export function validateV2(payload, {review = false} = {}) {
  const required = ['ok','schema','ready','sample','panels'];
  if (payload && Object.hasOwn(payload,'baseline')) {
    const baseline=payload.baseline;
    const expanded=Object.hasOwn(payload,'expandedAt');
    const panels=payload.panels;
    const coreValid=!review && shape(payload,[...required,'baseline',...(expanded?['expandedAt']:[])])
      && payload.ok === true && payload.schema === v2Schema
      && validResult(baseline)
      && baseline.ready === payload.ready && baseline.sample === payload.sample
      && new Set(baseline.genres.map(row=>row.key)).size === baseline.genres.length
      && (baseline.ready || !(baseline.stress.length || baseline.minutes.length || baseline.genres.length
        || baseline.correlation !== null));
    if (!coreValid) return false;
    if (!expanded) return shape(panels,panelKeys) && Object.values(panels).every(panel=>panel===null);
    const keys=[...new Set([...panelKeys,...publicExpansionKeys])];
    if (!payload.ready || !validDate(payload.expandedAt) || !payload.expandedAt.endsWith('T00:00:00.000Z')
      || !shape(panels,keys)) return false;
    return keys.every(key=>{
      const panel=panels[key];
      if (panel===null) return true;
      if (!publicExpansionKeys.includes(key) || !shape(panel,['sample','rows']) || panel.sample!==publicExpansionSampleFloor) return false;
      if (key==='emotion') return entries(panel.rows,dimensions,row=>row.label,row=>shape(row,['label','mean'])
        && decimals(row.mean,10) && row.mean>=0 && row.mean<=10);
      return key==='purpose'
        ? pooledValues(panel.rows,reviewPurposeChoices)
        : values(panel.rows,reviewDistributions[key]);
    });
  }
  const withTimestamp = payload && Object.hasOwn(payload,'generatedAt');
  const withPeriod = payload && Object.hasOwn(payload,'period');
  const fields=[...required,...(withTimestamp?['generatedAt']:[]),...(withPeriod?['period']:[]),
    ...(review?['profile','sourceModifiedAt']:[])];
  const month = value => typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
  if (!shape(payload,fields)
    || (review && (payload.profile !== reviewProfile || !withTimestamp || !validDate(payload.sourceModifiedAt)))
    || (withPeriod && (!payload.ready || !shape(payload.period,['startMonth','endMonth'])
      || !month(payload.period.startMonth) || !month(payload.period.endMonth)
      || payload.period.startMonth > payload.period.endMonth))
    || (withTimestamp && !validDate(payload.generatedAt)) || payload.ok !== true
    || payload.schema !== v2Schema || typeof payload.ready !== 'boolean'
    || !(payload.ready ? sample(payload.sample,30) : payload.sample === 0) || !shape(payload.panels,[...panelKeys,...optionalPanelKeys.filter(key=>Object.hasOwn(payload.panels??{},key))])) return false;
  const {panels, sample:total} = payload;
  if (!payload.ready) return Object.values(panels).every(panel => panel === null);
  if (review && (panels.stress !== null || panels.flow !== null)) return false;
  const allowedDistributions={...distributions,...optionalDistributions,...(review?reviewDistributions:{})};
  for (const [key, labels] of Object.entries(allowedDistributions)) {
    const panel = panels[key];
    if (panel === null || panel === undefined) continue;
    if (!shape(panel,['sample','rows']) || !sample(panel.sample,30,total)) return false;
    if (review && (key === 'genre' || key === 'purpose')) {
      if (!pooledValues(panel.rows,key === 'genre' ? reviewGenreChoices : reviewPurposeChoices)) return false;
    } else if (!values(panel.rows,labels)) return false;
  }
  const allowedMatrices={...matrices,...optionalMatrices,...(review?reviewMatrices:{})};
  for (const [key, [groups, labels]] of Object.entries(allowedMatrices)) {
    const panel = panels[key];
    if (panel !== null && panel !== undefined && !(shape(panel,['rows']) && entries(panel.rows,groups,row => row.label,row =>
      shape(row,['label','sample','values']) && sample(row.sample,10,total) && values(row.values,labels))
      && panel.rows.reduce((sum,row) => sum + row.sample,0) <= total)) return false;
  }
  const {emotionalFlow,emotion,correlation} = panels;
  const flowLabels=triples(review ? reviewFlowAxes : [bands,genreGroups,purposeGroups]);
  if (emotionalFlow !== null && !(shape(emotionalFlow,['sample','rows']) && sample(emotionalFlow.sample,30,total)
    && entries(emotionalFlow.rows,flowLabels,row => [row.stress,row.genre,row.purpose].join('|'),
      row => shape(row,['stress','genre','purpose','percent']) && percent(row.percent))
    && isRoundedDistribution(emotionalFlow.rows))) return false;
  if (emotion !== null && !(shape(emotion,['sample','rows']) && sample(emotion.sample,30,total)
    && entries(emotion.rows,dimensions,row => row.label,row => shape(row,['label','mean'])
      && decimals(row.mean,10) && row.mean >= 0 && row.mean <= 10))) return false;
  return correlation === null || (shape(correlation,['sample','rho']) && sample(correlation.sample,30,total)
    && decimals(correlation.rho,100) && Math.abs(correlation.rho) <= 1);
}

export class InvalidStorySummary extends Error {}

export class StoryHttpError extends Error {
  constructor(status) {
    super('HTTP ' + status);
    this.transient = status === 408 || status === 429 || status >= 500;
  }
}

export async function fetchStoryV2(endpoint, signal, {review = false} = {}) {
  const request = new Request(new URL(endpoint,location.href),{
    method:'GET', mode:review?'same-origin':'cors', credentials:review?'same-origin':'omit',
    redirect:review?'error':'follow', cache:'no-store', signal
  });
  const response = await fetch(request);
  if (!response.ok) throw new StoryHttpError(response.status);
  if (!(response.headers.get('content-type') || '').includes('application/json')) throw new InvalidStorySummary();
  const payload = await response.json().catch(() => { throw new InvalidStorySummary(); });
  if (!validateV2(payload,{review})) throw new InvalidStorySummary();
  return payload;
}
