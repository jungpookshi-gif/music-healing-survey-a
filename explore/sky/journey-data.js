const v1Panels = new Set(['prologue', 'stress', 'genres', 'minutes', 'correlation']);
const matrixPanels = new Set(['resonance', 'culture', 'generation', 'gender', 'status']);
const v2PanelNames = {genres: 'genre', flow: 'emotionalFlow'};
const shareRows = rows => rows.map(({label, percent}) => ({label: String(label), value: percent}));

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
    if (key === 'purpose') {
      return {kind:'share', sample:panel.sample, rows:rows.sort((a,b)=>b.value-a.value).map(row => ({...row,
        label:row.label === 'pooled' ? 'pooledPurposes' : row.label === 'none' ? 'noListening' : row.label,
      }))};
    }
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
  if (data.review) return key === 'emotion' ? 'emotionSampleRequired' : 'reviewWithheld';
  if (data.version === 2) return 'v2PanelAbsent';
  return v1Panels.has(key) ? 'figUnavailable' : 'v2Required';
}

export function panelFor(data, key) {
  if (!data?.release.ready) return null;
  const {version, release} = data;
  if (key === 'prologue') return {kind:'sample', value:release.sample};
  if (release.baseline && v1Panels.has(key)) return v1Panel(release.baseline,key);
  return version === 2 ? v2Panel(release, key) : v1Panel(release, key);
}
