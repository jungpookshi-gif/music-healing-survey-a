import {fetchPublicSummary} from '../../assets/scripts/api/public-summary.js';
import {createStoryDataStore} from '../../story/live-store.js';
import {storyV2Source} from '../../story/public-summary-v2.config.js';
import {fetchStoryV2, InvalidStorySummary} from '../../story/public-summary-v2.js';

const v1Panels = new Set(['prologue', 'stress', 'genres', 'minutes', 'correlation']);
const matrixPanels = new Set(['resonance', 'culture', 'generation', 'gender', 'status']);
const v2PanelNames = {genres: 'genre', flow: 'emotionalFlow'};
const shareRows = rows => rows.map(({label, percent}) => ({label: String(label), value: percent}));

function approvedV2Endpoint() {
  if (!storyV2Source?.endpoint || storyV2Source.fixture || storyV2Source.snapshot) return null;
  let url;
  try {
    url = new URL(storyV2Source.endpoint);
  } catch {
    return null;
  }
  if (url.origin !== 'https://script.google.com' ||
    !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) || url.username || url.password) return null;
  return url.href;
}

async function fetchPreferredV2(endpoint, signal) {
  const deadline = new AbortController();
  const abort = () => deadline.abort();
  if (signal.aborted) abort();
  signal.addEventListener('abort', abort, {once:true});
  // Leave time for the V1 request if V2 does not return.
  const timeout = setTimeout(abort, 5_000);
  try {
    return await fetchStoryV2(endpoint, deadline.signal);
  } finally {
    signal.removeEventListener('abort', abort);
    clearTimeout(timeout);
  }
}

async function loadJourneyData(signal) {
  const endpoint = approvedV2Endpoint();
  if (endpoint) {
    try {
      return {version:2, release:await fetchPreferredV2(endpoint, signal)};
    } catch {
      if (signal.aborted) throw signal.reason;
    }
  }

  try {
    const release = await fetchPublicSummary(signal);
    const duplicateGenres = new Set(release.genres.map(row => row.key)).size !== release.genres.length;
    const leakedSuppression = !release.ready &&
      (release.genres.length || release.stress.length || release.minutes.length || release.correlation !== null);
    if (duplicateGenres || leakedSuppression) throw new InvalidStorySummary();
    return {version:1, release, fallback:Boolean(endpoint)};
  } catch (error) {
    if (error instanceof SyntaxError || error.message === 'Invalid public summary') throw new InvalidStorySummary();
    throw error;
  }
}

export function createJourneyData({isVisible, onChange}) {
  return createStoryDataStore({load:loadJourneyData, isVisible, onChange, timeoutMs:20_000});
}

function v1Panel(release, key) {
  if (key === 'correlation') {
    return release.correlation === null ? null : {kind:'rho', value:release.correlation};
  }
  if (key === 'genres') {
    return release.genres.length ? {
      kind:'share', rows:release.genres.map(({key, percent}) => ({label:key, key, value:percent}))
    } : null;
  }
  if (key === 'stress' || key === 'minutes') {
    return release[key].length ? {
      kind:'share', rows:release[key].map(({from, to, percent}) => ({
        label:from === to ? String(from) : `${from}–${to}`, value:percent
      }))
    } : null;
  }
  return null;
}

function v2Panel(release, key) {
  const panel = key === 'stress'
    ? release.panels.stressBands ?? release.panels.stress
    : release.panels[v2PanelNames[key] ?? key];
  if (!panel) return null;

  if (key === 'correlation') return {kind:'rho', sample:panel.sample, value:panel.rho};
  if (key === 'emotion') return {
    kind:'score', sample:panel.sample,
    rows:panel.rows.map(({label, mean}) => ({label, value:mean}))
  };
  if (key === 'flow') return {
    kind:'flow', sample:panel.sample,
    rows:panel.rows.map(({stress, genre, purpose, percent}) => ({stress, genre, purpose, value:percent}))
  };
  if (matrixPanels.has(key)) return {
    kind:'matrix', rows:panel.rows.map(({label, sample, values}) => ({label, sample, values:shareRows(values)}))
  };
  if (['stress', 'minutes', 'genres', 'purpose'].includes(key)) {
    const rows = shareRows(panel.rows);
    return {kind:'share', sample:panel.sample, rows:key === 'genres' ? rows.map(row => ({...row, key:row.label})) : rows};
  }
  return null;
}

export function missingPanelReason({data, error}, key) {
  if (!data) {
    if (error === 'schema') return 'schemaError';
    return error ? 'unavailable' : 'loading';
  }
  if (!data.release.ready) return 'insufficient';
  if (data.version === 2) return 'v2PanelAbsent';
  return v1Panels.has(key) ? 'figUnavailable' : 'v2Required';
}

export function panelFor(data, key) {
  if (!data?.release.ready) return null;
  const {version, release} = data;
  if (key === 'prologue') return {kind:'sample', value:release.sample};
  return version === 2 ? v2Panel(release, key) : v1Panel(release, key);
}
