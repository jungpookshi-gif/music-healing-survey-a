import {publicSummaryEndpoint, publicSummarySchema} from './config.js';
import {genres} from '../i18n/results.js';

const keys = (value, expected) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === expected.length && expected.every(key => Object.hasOwn(value,key));
const percentage = value => Number.isInteger(value) && value >= 0 && value <= 100 && value % 5 === 0;
function validBands(rows, upper, limit = 4) {
  return Array.isArray(rows) && (rows.length === 0 || (rows.length >= 2 && rows.length <= limit &&
    rows[0].from === 0 && rows[rows.length - 1].to === upper &&
    rows.every((v,i) => keys(v,['from','to','percent']) && Number.isInteger(v.from) && Number.isInteger(v.to) &&
      v.from <= v.to && (i === 0 || v.from === rows[i - 1].to + 1) && percentage(v.percent))));
}
function validResult(value, minuteBandLimit) {
  return keys(value,['ok','schema','ready','sample','batch','stress','minutes','genres','correlation']) &&
    value.ok === true && value.schema === publicSummarySchema && typeof value.ready === 'boolean' &&
    Number.isSafeInteger(value.sample) && value.batch === 5 &&
    (value.ready ? value.sample >= 30 && value.sample % value.batch === 0 : value.sample === 0) &&
    validBands(value.stress,10) && validBands(value.minutes,1440,minuteBandLimit) &&
    Array.isArray(value.genres) && value.genres.length <= Object.keys(genres).length &&
    value.genres.every(v => keys(v,['key','percent']) && Object.hasOwn(genres,v.key) && percentage(v.percent)) &&
    (value.correlation === null || (Number.isFinite(value.correlation) && Math.abs(value.correlation) <= 1));
}


export async function fetchPublicSummary(signal, onResponse, {minuteBandLimit = 4} = {}) {
  const request=new Request(publicSummaryEndpoint,{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',signal});
  const response=await fetch(request);
  onResponse?.({
    method:request.method,mode:request.mode,credentials:request.credentials,status:response.status,
    type:response.type,redirected:response.redirected,finalHost:new URL(response.url).hostname,
  });
  if (!response.ok) throw Error('HTTP');
  const values = await response.json();
  if (!validResult(values, minuteBandLimit)) throw Error('Invalid public summary');
  return values;
}
