import {fetchPublicSummary} from './public-summary.js';
import {createStoryDataStore, refreshInterval} from '../../../story/live-store.js';
import {storyV2Source} from '../../../story/public-summary-v2.config.js?v=expanded-v2-20261209';
import {fetchStoryV2, InvalidStorySummary} from '../../../story/public-summary-v2.js?v=expanded-v2-20261209';
import {reviewSnapshotPath} from '../../../story/review-profile.js';

let current = {data:null, error:null, checkedAt:null, pending:false};
const listeners = new Set();

function approvedV2Endpoint() {
  if (!storyV2Source?.endpoint || storyV2Source.fixture || storyV2Source.snapshot) return null;
  let url;
  try {
    url = new URL(storyV2Source.endpoint);
  } catch {
    return null;
  }
  if (url.origin !== 'https://script.google.com' ||
    !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) || url.username || url.password ||
    url.searchParams.get('view') !== 'public-stats-v2') return null;
  return url.href;
}

async function fetchPreferredV2(endpoint, signal) {
  const deadline = new AbortController();
  const abort = () => deadline.abort();
  if (signal.aborted) abort();
  signal.addEventListener('abort', abort, {once:true});
  // Leave time for the V1 request if V2 does not return.
  const timeout = setTimeout(abort, 12_000);
  try {
    return await fetchStoryV2(endpoint, deadline.signal);
  } finally {
    signal.removeEventListener('abort', abort);
    clearTimeout(timeout);
  }
}

async function loadRelease(signal) {
  // This flag and the aggregate file are set only in the owner-only deployment.
  if (storyV2Source?.ownerPreview === true) {
    return {version:2, review:true, release:await fetchStoryV2(reviewSnapshotPath,signal,{review:true})};
  }
  const endpoint = approvedV2Endpoint();
  if (endpoint) {
    try {
      const release = await fetchPreferredV2(endpoint, signal);
      if ((storyV2Source.requireBaseline || storyV2Source.baselineOnly) && !release.baseline) {
        throw new InvalidStorySummary();
      }
      if (release.expandedAt) return {version:2, release};
      // Retain the V1 chart semantics and identify the actual transport separately.
      return release.baseline ? {version:1, release:release.baseline, baselineV2:true} : {version:2, release};
    } catch (error) {
      if (signal.aborted) throw signal.reason;
      // Once V2 has loaded, preserve that validated release during outages.
      if (current.data?.version === 2) throw error;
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

const store = createStoryDataStore({
  load:loadRelease,
  isVisible:()=>listeners.size > 0 && !document.hidden,
  onChange(state) {
    current = state;
    for (const listener of listeners) listener(state);
  },
  timeoutMs:35_000,
});

export const releaseStore = {
  get state() { return current; },
  refresh:store.refresh,
  refreshIfDue:store.refreshIfDue,
  subscribe(listener) {
    listeners.add(listener);
    queueMicrotask(store.refreshIfDue);
    return ()=>listeners.delete(listener);
  },
};

document.addEventListener('visibilitychange',()=>{
  if (document.hidden) store.pause();
  else store.refreshIfDue();
});
setInterval(store.refreshIfDue,refreshInterval);

function numericBands(panel) {
  return (panel?.rows ?? []).map(({label,percent})=>{
    const [from,to=from]=String(label).split('–').map(Number);
    return {from,to,percent};
  });
}

// A common view for the core cards. A withheld V2 panel stays empty.
export function coreSummary(data) {
  if (!data) return null;
  const {version,release} = data;
  if (version === 1) return {...release,version,baselineV2:data.baselineV2===true};
  if (release.baseline) return {...release.baseline,version,expandedV2:true};
  const {panels} = release;
  return {
    ready:release.ready,
    version,
    review:data.review === true,
    sample:release.sample,
    generatedAt:release.generatedAt,
    sourceModifiedAt:release.sourceModifiedAt,
    stress:numericBands(panels.stressBands ?? panels.stress),
    minutes:numericBands(panels.minutes),
    genres:(panels.genre?.rows ?? []).map(({label,percent})=>({key:label,percent})),
    correlation:panels.correlation?.rho ?? null,
    denominators:{
      stress:(panels.stressBands ?? panels.stress)?.sample,
      minutes:panels.minutes?.sample,
      genres:panels.genre?.sample,
      correlation:panels.correlation?.sample,
    },
  };
}
