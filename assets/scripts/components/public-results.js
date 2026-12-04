import {fetchPublicSummary} from '../api/public-summary.js';
import {defaultLanguage, languages} from '../i18n/languages.js';
import {genres, translations} from '../i18n/results.js';

const interval = 5 * 60 * 1000;
const targets = [...document.querySelectorAll('[data-results]')];
const status = document.getElementById('public-results-status');

let latest, pending = false, lastAttempt = 0, failed = false;
const locale = () => languages.includes(document.documentElement.lang) ? document.documentElement.lang : defaultLanguage;
const t = key => translations[key][languages.indexOf(locale())];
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
      text = genres[part.key][languages.indexOf(locale())];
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
  if (heading) heading.textContent = t('heading');
  if (status) {
    status.textContent = failed ? t(latest ? 'stale' : 'unavailable') : latest ? t(latest.ready ? 'note' : 'insufficient') : t('loading');
  }
  const orbit = document.getElementById('data-orbit');
  if (orbit) {
    const groups = (latest?.ready ? latest.genres : []).map(part => ({
      key: part.key,
      label: genres[part.key][languages.indexOf(locale())],
      percent: part.percent,
      share: part.percent === 0 ? '< 5%' : '≈ ' + fmt(part.percent) + '%',
    }));
    orbit.dispatchEvent(new CustomEvent('mhd:public-genres', {detail: {groups, sample: latest?.sample ?? 0}}));
  }
  for (const target of targets) {
    const name = target.dataset.results;
    const title = element('h2','result-title',t(name));
    if (!latest?.ready) {
      target.replaceChildren(title,element('p','results-note',t(failed?'unavailable':latest?'insufficient':'loading')));
      continue;
    }
    if (name === 'sample') {
      target.replaceChildren(title,element('strong','result-count',fmt(latest.sample)),element('p','results-note',t('available')));
    } else if (name === 'correlation') {
      target.replaceChildren(title,...(latest.correlation === null ? [element('p','results-note',t('insufficient'))] :
        [element('strong','result-count','ρ ≈ ' + fmt(latest.correlation,1)),element('p','results-note',t('assocNote'))]));
    } else {
      target.replaceChildren(title,...chart(name,latest[name]));
    }
  }
}

async function refresh() {
  if (document.hidden || pending) return;
  lastAttempt = Date.now();
  pending = true;
  const control = new AbortController();
  const timer = setTimeout(() => control.abort(), 12000);
  try {
    latest = await fetchPublicSummary(control.signal);
    failed = false;
  } catch {
    failed = true;
  } finally {
    clearTimeout(timer);
    pending = false;
    render();
  }
}

render();
refresh();
setInterval(refresh, interval);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - lastAttempt >= interval) refresh();
});
document.getElementById('language')?.addEventListener('change',render);
