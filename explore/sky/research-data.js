import {coreSummary, releaseStore} from '../../assets/scripts/api/public-release.js?v=expanded-v2-20261209';

export function createResearchData(onChange) {
  const state={release:null,status:'loading',pending:false,received:null};

  function receive(next) {
    const release=coreSummary(next.data);
    Object.assign(state,{
      release,
      status:next.error ? (release?.ready ? 'stale' : 'unavailable') :
        release ? (release.ready ? 'note' : 'insufficient') : 'loading',
      pending:next.pending,
      received:next.checkedAt,
    });
    onChange(state);
  }

  releaseStore.subscribe(receive);
  return {state,refresh:releaseStore.refresh};
}
