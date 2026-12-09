import {languages as langCodes} from './scripts/i18n/languages.js';
import {genres,translations} from './scripts/i18n/results.js';
import {coreSummary,releaseStore} from './scripts/api/public-release.js?v=expanded-v2-20261209';
import {v2Words,v2Labels} from '../story/v2-words.js?v=expanded-v2-20261209';

const refreshWords=['새로 고침','Làm mới','Refresh','刷新','Шинэчлэх'];
const targets = [...document.querySelectorAll('[data-results]')];
const status = document.getElementById('public-results-status');

let latest;
let failed = false;
const locale = () => langCodes.includes(document.documentElement.lang) ? document.documentElement.lang : 'ko';
const tr = values => values[langCodes.indexOf(locale())];
const t = key => tr(translations[key]);
const fmt = (number, digits = 0) => new Intl.NumberFormat(locale(), {maximumFractionDigits:digits}).format(number);
function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}
function chart(name, data) {
  if (!data.length) return [element('p','results-note',t('insufficient'))];
  const chartList = element('ul','result-bars');
  for (const part of data) {
    let text;
    if (name === 'genres') {
      text = (genres[part.key] ?? v2Labels[part.key])[langCodes.indexOf(locale())];
    } else {
      const unit = name === 'minutes' ? t('min') : t('point');
      const band = part.from === part.to ? fmt(part.from) :
        name === 'minutes' && part.to === 1440 ? '≥ ' + fmt(part.from) : fmt(part.from) + '–' + fmt(part.to);
      text = band + ' ' + unit;
    }
    const label = element('span','result-name',text);
    const meter = element('meter');
    meter.max = 100;
    meter.value = part.percent;
    meter.setAttribute('aria-label',text);
    const number = element('strong','result-percent',part.percent === 0 ? '< 5%' : '≈ ' + fmt(part.percent) + '%');
    const row = element('li','result-bar');
    row.append(label,meter,number);
    chartList.append(row);
  }
  return [chartList,element('p','results-note',t('percentNote'))];
}
function render() {
  const heading = document.querySelector('[data-results-heading]');
  if (heading) heading.textContent = latest?.review ? tr(v2Words.reviewAtlasTitle) : t('heading');
  if (status) {
    const state = releaseStore.state;
    const message = failed ? t(latest ? 'stale' : 'unavailable') :
      latest ? (latest.ready && latest.version === 2 ? tr(v2Words.v2Note) : t(latest.ready ? 'note' : 'insufficient')) : t('loading');
    const formatDate = value => new Intl.DateTimeFormat(locale(),{dateStyle:'short',timeStyle:'short'}).format(new Date(value));
    const source=latest?.review?v2Words.ownerReview:latest?.expandedV2?v2Words.expandedV2Live:latest?.baselineV2?v2Words.baselineV2Live:null;
    const parts = [source?tr(source):null,message].filter(Boolean);
    if (latest?.sourceModifiedAt) parts.push(tr(v2Words.purposeSourceTime)+' '+formatDate(latest.sourceModifiedAt));
    if (latest?.generatedAt) parts.push(tr(v2Words.generatedAt)+' '+formatDate(latest.generatedAt));
    if (state.checkedAt) parts.push(tr(v2Words.checked)+' '+formatDate(state.checkedAt));
    status.textContent=parts.join(' · ');
    status.setAttribute('aria-busy',String(state.pending));
  }
  const orbit = document.getElementById('data-orbit');
  if (orbit) {
    const groups = (latest?.ready ? latest.genres : []).map(part => ({
      key: part.key,
      label: (genres[part.key] ?? v2Labels[part.key])[langCodes.indexOf(locale())],
      percent: part.percent,
      share: part.percent === 0 ? '< 5%' : '≈ ' + fmt(part.percent) + '%',
    }));
    orbit.dispatchEvent(new CustomEvent('mhd:public-genres', {detail: {groups, sample: latest?.denominators?.genres ?? latest?.sample ?? 0}}));
  }
  for (const target of targets) {
    const name = target.dataset.results;
    const title = element('h2','result-title',latest?.review && name==='sample'?tr(v2Words.reviewSampleShort):t(name));
    if (!latest?.ready) {
      target.replaceChildren(title,element('p','results-note',t(failed?'unavailable':latest?'insufficient':'loading')));
      continue;
    }
    if (name === 'sample') {
      target.replaceChildren(title,element('strong','result-count',fmt(latest.sample)),element('p','results-note',t('available')));
    } else if (name === 'correlation') {
      target.replaceChildren(title,...(latest.correlation === null ? [element('p','results-note',t('insufficient'))] :
        [element('strong','result-count','ρ ≈ ' + fmt(latest.correlation,latest.version===2?2:1)),element('p','results-note',latest.version===2?tr(v2Words.correlationLimits):t('assocNote'))]));
    } else {
      target.replaceChildren(title,...chart(name,latest[name]));
    }
    const denominator=latest.denominators?.[name];
    if (denominator !== undefined) target.append(element('p','results-note',tr(v2Words.groupSample)+' · '+fmt(denominator)));
  }
}

const refresh = document.getElementById('public-results-refresh');
if (refresh) refresh.onclick=releaseStore.refresh;
releaseStore.subscribe(state=>{
  failed=Boolean(state.error);
  latest=coreSummary(state.data);
  if (refresh) refresh.disabled=state.pending;
  render();
});
document.getElementById('language')?.addEventListener('change',()=>{
  if (refresh) refresh.textContent=tr(refreshWords);
  render();
});
if (refresh) refresh.textContent=tr(refreshWords);
render();
