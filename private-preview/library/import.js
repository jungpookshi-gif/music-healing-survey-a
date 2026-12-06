import {catalogueSchema, fields, validateCatalogue} from '../../explore/sky/catalogue/catalogue.js';

export function parseCsv(contents) {
  const records = [];
  let row = [], field = '', quoted = false, quoteClosed = false;
  for (let i = 0; i < contents.length; i++) {
    const char = contents[i];
    if (quoted) {
      if (char === '"' && contents[i + 1] === '"') { field += '"'; i++; }
      else if (char === '"') { quoted = false; quoteClosed = true; }
      else field += char;
    } else if (char === ',' || char === '\n' || char === '\r') {
      row.push(field);
      quoteClosed = false;
      field = '';
      if (char === ',') continue;
      if (char === '\r' && contents[i + 1] === '\n') i++;
      if (row.some(Boolean)) records.push(row);
      row = [];
    } else if (char === '"' && !field && !quoteClosed) {
      quoted = true;
    } else {
      if (quoteClosed || char === '"') throw Error('Unexpected CSV quote on row ' + (records.length + 1));
      field += char;
    }
  }
  if (quoted) throw Error('Unterminated CSV field');
  if (row.length || field) records.push([...row, field]);
  const headers = records.shift();
  if (!headers?.length || new Set(headers).size !== headers.length || headers.some(header => !fields.includes(header))) throw Error('Unknown or duplicate CSV column');
  return records.map((values, index) => {
    if (values.length !== headers.length) throw Error('CSV column mismatch on row ' + (index + 2));
    return Object.fromEntries(headers.map((name, offset) => [name, values[offset]]));
  });
}

export function readImport(contents, json) {
  const cleaned = contents.replace(/^\uFEFF/, '');
  const data = json ? JSON.parse(cleaned) : parseCsv(cleaned);
  if (!Array.isArray(data) && data?.schema !== catalogueSchema) throw Error('Unknown music catalogue schema');
  const records = Array.isArray(data) ? data : data.tracks;
  if (!Array.isArray(records)) throw Error('No import records');
  return validateCatalogue(records.map(row => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw Error('Invalid import record');
    return {...row, status: ['pending','rights-pending'].includes(row.status) ? row.status : 'draft'};
  }));
}
