(function (root) {
  'use strict';
  function publicEndpoint(value) {
    let url;
    try { url = new URL(value); }
    catch { throw Error('endpoint_not_configured'); }
    if (url.origin !== 'https://script.google.com' ||
        !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname) || url.search || url.hash) {
      throw Error('endpoint_not_configured');
    }
    return url.href;
  }
  async function requestSurvey(endpoint, action, payload) {
    if (action !== 'validate' && action !== 'submit') throw Error('action_not_allowed');
    const url = publicEndpoint(endpoint);
    if (!payload || typeof payload.id !== 'string') throw Error('invalid_payload');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    try {
      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        redirect: 'follow',
        body: new URLSearchParams({ action, payload: JSON.stringify(payload) }),
        signal: controller.signal
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw Error('unconfirmed_response');
      }
      const result = await response.json();
      if (!result || typeof result.ok !== 'boolean') throw Error('unconfirmed_response');
      if (!result.ok) return {ok:false, error:typeof result.error === 'string' ? result.error : 'unconfirmed_response'};
      if (action === 'validate') {
        if (result.stored !== false || result.fields !== 26) throw Error('unconfirmed_response');
        return {ok:true, stored:false, fields:26};
      }
      if (result.id !== payload.id ||
          !(result.stored === true || (result.retry === true && result.stored === false))) {
        throw Error('unconfirmed_receipt');
      }
      return {ok:true, stored:result.stored, retry:result.retry === true};
    } finally {
      clearTimeout(timeout);
    }
  }
  root.MhdSurveyApi = Object.freeze({requestSurvey});
})(globalThis);
