import {fetchPublicSummary} from '../../assets/scripts/api/public-summary.js';

export function createResearchData(onChange, load=fetchPublicSummary) {
  const state={release:null, status:'loading', pending:false, received:null};
  async function refresh(){
    if(state.pending)return;
    state.pending=true;
    if(!state.release)state.status='loading';
    onChange(state);
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
    try{
      const value=await load(controller.signal);
      if(new Set(value.genres.map(row=>row.key)).size!==value.genres.length)throw Error('Duplicate genre');
      if(!value.ready&&(value.genres.length||value.stress.length||value.minutes.length||value.correlation!==null))
        throw Error('Unexpected published values');
      state.release=value;state.received=new Date();state.status=value.ready?'note':'insufficient';
    } catch {
      state.status=state.release?.ready?'stale':'unavailable';
    } finally {
      clearTimeout(timeout);state.pending=false;onChange(state);
    }
  }
  return {state,refresh};
}
