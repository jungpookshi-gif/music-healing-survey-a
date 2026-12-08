import {InvalidStorySummary, StoryHttpError} from './public-summary-v2.js';

export const refreshInterval = 5 * 60 * 1000;

export function createStoryDataStore({
  load,
  isVisible,
  onChange,
  retryNetwork = true,
  timeoutMs = 6_000,
  retryDelayMs = 500
}) {
  let state = {data:null, error:null, checkedAt:null, pending:false};
  let active = null;
  let lastAttempt = null;

  function update(changes) {
    state = {...state,...changes};
    onChange(state);
  }

  function attemptRefresh() {
    if (active || !isVisible()) return;
    return refresh();
  }

  async function refresh() {
    const request = {controller:null,cancelled:false};
    active = request;
    lastAttempt = Date.now();
    update({pending:true});

    try {
      const attempts = retryNetwork ? 2 : 1;
      for (let attempt = 0; attempt < attempts; attempt++) {
        const controller = new AbortController();
        request.controller = controller;
        const deadline = setTimeout(() => controller.abort(),timeoutMs);

        let data;
        try {
          data = await load(controller.signal);
        } catch (error) {
          if (request.cancelled || !isVisible()) break;
          const invalid = error instanceof InvalidStorySummary;
          const terminal = error instanceof StoryHttpError && !error.transient;
          if (invalid || terminal || attempt === attempts - 1) {
            update({error:invalid ? 'schema' : 'network'});
            break;
          }
          await new Promise(resolve => setTimeout(resolve,retryDelayMs));
          if (request.cancelled || !isVisible()) break;
          continue;
        } finally {
          clearTimeout(deadline);
        }

        if (!request.cancelled && isVisible()) {
          update({data,error:null,checkedAt:new Date()});
        }
        break;
      }
    } finally {
      active = null;
      update({pending:false});
      if (request.cancelled && isVisible() && (!state.checkedAt || lastAttempt === null)) {
        attemptRefresh();
      }
    }
  }

  return {
    refresh:attemptRefresh,
    refreshIfDue() {
      if (lastAttempt === null || Date.now() - lastAttempt >= refreshInterval) return attemptRefresh();
    },
    pause() {
      if (!active) return;
      lastAttempt = null;
      active.cancelled = true;
      active.controller?.abort();
    }
  };
}
