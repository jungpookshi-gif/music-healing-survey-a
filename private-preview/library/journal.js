import {canApprove} from '../../explore/sky/catalogue/acceptance.js';
import {normalizeTrack,validateCatalogue} from '../../explore/sky/catalogue/catalogue.js';

export const transitions = {
  draft: ['pending', 'rights-pending', 'disabled'],
  pending: ['draft', 'approved', 'failed', 'rights-pending', 'disabled'],
  approved: ['pending', 'published', 'disabled'],
  published: ['disabled'],
  failed: ['pending', 'disabled'],
  'rights-pending': ['pending', 'disabled'],
  disabled: ['draft']
};

export function applyChange(previous, operation) {
  const before=previous.map(normalizeTrack);
  const byId = new Map(before.map(row => [row.id, row]));
  if (operation.kind === 'import') {
    for (const record of operation.records) {
      if (!['draft', 'pending', 'rights-pending'].includes(record.status)) throw Error('Imports must enter review');
      if (byId.has(record.id)) throw Error('Existing ID: ' + record.id);
      byId.set(record.id, record);
    }
  } else if (operation.kind === 'edit') {
    const old = byId.get(operation.record.id);
    if (operation.create && old) throw Error('Existing ID: ' + operation.record.id);
    if (!operation.create && !old) throw Error('Track was not found');
    if (operation.expected && JSON.stringify(old) !== JSON.stringify(normalizeTrack(operation.expected))) throw Error('Track changed in a different tab');
    const status = old ? (['approved', 'published'].includes(old.status) ? 'pending' : old.status) : 'draft';
    byId.set(operation.record.id, {...operation.record, status});
  } else if (operation.kind === 'batch-status') {
    for (const id of new Set(operation.ids)) {
      const record=byId.get(id);
      if (!record || !transitions[record.status].includes(operation.status) ||
          !canApprove(record,operation.evidence.get(id))) throw Error('QA evidence required for '+id);
      byId.set(id,{...record,status:operation.status});
    }
  } else if (operation.kind === 'status') {
    const old = byId.get(operation.id);
    if (operation.expected && JSON.stringify(old) !== JSON.stringify(normalizeTrack(operation.expected))) throw Error('Track changed in a different tab');
    if (!old || !transitions[old.status].includes(operation.status)) throw Error('Invalid status transition');
    if (['approved','published'].includes(operation.status) && !canApprove(old,operation.evidence?.get(old.id))) {
      throw Error('Matching playback and rights evidence is required');
    }
    byId.set(old.id, {...old, status: operation.status});
  } else if (operation.kind === 'undo') {
    for (const change of operation.changes) {
      if (JSON.stringify(byId.get(change.id) ?? null) !== JSON.stringify(change.after?normalizeTrack(change.after):null)) throw Error('Track changed since the selected action');
      if (change.before) byId.set(change.id, normalizeTrack(change.before));
      else byId.delete(change.id);
    }
  } else throw Error('Unknown catalogue action');
  const next = validateCatalogue([...byId.values()]);
  const output = new Map(next.map(row => [row.id, row]));
  const origin = new Map(before.map(row => [row.id, row]));
  const ids = new Set([...origin.keys(), ...output.keys()]);
  return {next, changes: [...ids].map(id => ({id, before: origin.get(id) ?? null, after: output.get(id) ?? null}))
    .filter(change => JSON.stringify(change.before) !== JSON.stringify(change.after))};
}
