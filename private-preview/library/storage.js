import {applyChange} from './journal.js';

export function openMusicLibrary(name = 'mhd-owner-music-library') {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore('tracks', {keyPath: 'id'});
      db.createObjectStore('journal', {keyPath: 'id', autoIncrement: true});
    };
    request.onblocked = () => reject(Error('Close other library tabs to update the database'));
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

export function listMusicLibrary(db) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['tracks', 'journal'], 'readonly');
    const tracks = tx.objectStore('tracks').getAll();
    const latest = tx.objectStore('journal').openCursor(null, 'prev');
    const history = [];
    latest.onsuccess = () => {
      const cursor = latest.result;
      if (!cursor) return;
      const {id, kind, at, changes, reverted} = cursor.value;
      history.push({id, kind, at, count: changes.length, reverted});
      if (history.length < 40) cursor.continue();
    };
    tx.oncomplete = () => resolve({tracks: tracks.result, history});
    tx.onabort = () => reject(tx.error);
  });
}

export function writeMusicLibrary(db, operation) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['tracks', 'journal'], 'readwrite');
    const store = tx.objectStore('tracks'), journal = tx.objectStore('journal');
    const read = store.getAll(), last = journal.openCursor(null, 'prev');
    let failure, outcome, updated = false;
    function update() {
      if (updated || read.readyState !== 'done' || last.readyState !== 'done') return;
      updated = true;
      try {
        const latest = last.result?.value;
        const command = operation.kind === 'undo' ? {kind: 'undo', changes: latest?.changes} : operation;
        if (operation.kind === 'undo' && (!latest || latest.kind === 'undo' || latest.id !== operation.eventId)) throw Error('Only the current latest action can be rolled back');
        outcome = applyChange(read.result, command);
        if (!outcome.changes.length) return;
        for (const {id, after} of outcome.changes) {
          if (after) store.put(after);
          else store.delete(id);
        }
        journal.add({kind: command.kind, at: new Date().toISOString(), changes: outcome.changes,
          reverted: command.kind === 'undo' ? latest.id : null});
      } catch (error) {
        failure = error;
        tx.abort();
      }
    }
    read.onsuccess = last.onsuccess = update;
    tx.oncomplete = () => resolve(outcome);
    tx.onabort = () => reject(failure || tx.error || Error('Catalogue update was aborted'));
  });
}
