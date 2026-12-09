import {genres, translations} from '../../assets/scripts/i18n/results.js';
import {releaseStore as data} from '../../assets/scripts/api/public-release.js?v=expanded-v2-20261209';
import {reviewMethodKeys, v2Labels, v2Words} from '../../story/v2-words.js?v=expanded-v2-20261209';
import {missingPanelReason, panelFor} from './journey-data.js?v=expanded-v2-sky-20261209';
import {journeyChart, journeyValues} from './journey-charts.js';
import {chapters, scenes, text, research, requiredData} from './journey-copy.js';
import {createJourneyPortrait} from './journey-portrait.js';

// Scenery waypoints are independent of the scale and coordinates of the charts.
const waypoints = {
  prologue: [0.22,-0.32,0.12, -0.28,0.18,1.65],
  stress: [-0.61,0.37,-0.2, 0.15,0.52,2.05],
  genres: [0,0,0, 0.65,0.07,0.92],
  minutes: [0.38,0.22,-0.15, 0.95,0.25,1.23],
  purpose: [0.54,0.12,0.16, 1.15,0.42,1.62],
  flow: [0.45,0.32,0.25, 1.37,-0.27,1.72],
  resonance: [-0.42,0.2,0.12, 1.7,0.26,1.87],
  culture: [0.65,-0.32,-0.23, 2.05,0.38,1.49],
  generation: [0.38,0.42,0.3, 2.32,0.04,1.23],
  gender: [-0.4,-0.13,0.18, 2.52,-0.17,1.39],
  status: [-0.52,0.53,0.05, 2.71,0.03,1.74],
  emotion: [0.06,0.24,0.11, 2.96,0.42,1.86],
  correlation: [0,0,0, 3.5,0.12,0.91],
};
const compactLayout = matchMedia('(max-width: 820px)');
const shortLayout = matchMedia('(max-height: 490px)');
const clamp = value => Math.max(0, Math.min(1, value));
const html = (tag, value, className) => {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
};
const fill = (pattern, args) => pattern.replace(/\{(\w+)\}/g, (_, key) => args[key] ?? '');

export function createJourney({get, languages, camera, free, setReduced}) {
  const root = get('sj'), stage = get('sj-stage'), steps = get('sj-steps'), nav = get('sj-chapter');
  const chart = get('sj-chart'), context = get('sj-chart-context'), status = get('sj-stage-status');
  const stageTitle = get('sj-stage-title'), chapterFor = scene => chapters.find(chapter => chapter.id === scene.chapter);
  let language = 0, active = false, reduced = false, systemReduced = false, paused = false;
  let artistic = true, started = false, sceneIndex = 0, shownIndex = 0, scrollFrame = 0;
  let state = {data:null, pending:false, error:null, checkedAt:null};
  let lastStatus = '';
  let panels = [];
  let format = new Intl.NumberFormat(languages[0], {maximumFractionDigits:2});

  const tr = value => value[language];
  const t = key => {
    if (state.data?.review && ['publishedSample','sampleLabel','groupSample'].includes(key)) return tr(v2Words.reviewSampleShort);
    return tr(text[key] || v2Words[key] || translations[key] || [key,key,key,key,key]);
  };
  const number = value => format.format(value);
  const share = value => value === 0 ? '< 5%' : '≈ ' + format.format(value) + '%';
  const label = key => {
    const scene = scenes.find(item => item.key === key);
    const localized = genres[key] || v2Labels[key] || scene?.title;
    return localized ? tr(localized) : String(key);
  };
  function receive(next) {
    const changed = next.data !== state.data || next.error !== state.error;
    state = next;
    if (changed) updateResults();
    updateStatus();
  }
  get('sj-portrait').append(createJourneyPortrait());

  const makeButton = (id, key, handler) => {
    const button = html('button',t(key));
    button.id = id;
    button.type = 'button';
    button.addEventListener('click',handler);
    return button;
  };
  const chartIndex = html('details',undefined,'sj-chart-index');
  chartIndex.id = 'sj-data-index';
  chartIndex.hidden = true;
  const chartIndexSummary = html('summary');
  const chartIndexList = html('ul');
  chartIndex.append(chartIndexSummary,chartIndexList);

  const articles = scenes.map((scene,index) => {
    const article = html('article',undefined,'sj-step');
    article.id = 'sj-step-' + scene.key;
    const chapter = html('p',undefined,'sj-chapter');
    const heading = html('h3',undefined,'sj-step-title');
    heading.id = 'sj-heading-' + scene.key;
    heading.tabIndex = -1;
    article.setAttribute('aria-labelledby',heading.id);
    const question = html('p',undefined,'sj-question');
    const body = html('p',undefined,'sj-body');
    const insight = html('p',undefined,'sj-insight');
    const limits = html('p',undefined,'sj-limits');
    const methods = html('p',undefined,'sj-panel-note');
    const detail = html('details',undefined,'sj-panel-values');
    const summary = html('summary');
    const values = html('div',undefined,'sj-table-wrap');
    detail.append(summary,values);
    article.append(chapter,heading,question,body);
    if (index === 0) {
      const actions = html('div',undefined,'sj-actions');
      actions.append(makeButton('sj-start','start',()=>goTo(1)),makeButton('sj-refresh','refresh',()=>data.refresh()));
      article.append(actions,chartIndex);
    }
    article.append(insight,limits,methods,detail);
    if (index === scenes.length - 1) {
      const evidence = html('section',undefined,'sj-evidence');
      const studyTitle = html('h4'), studyBody = html('p'), studyLimit = html('p');
      const source = html('a');
      source.href = research.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      evidence.append(studyTitle,studyBody,studyLimit,source);
      article.append(evidence);
      article.evidence = {studyTitle,studyBody,studyLimit,source};
      const actions = html('div',undefined,'sj-actions');
      actions.append(makeButton('sj-exit','exit',()=>free('music')));
      article.append(actions);
    }
    steps.append(article);
    return {article,chapter,heading,question,body,insight,limits,methods,detail,summary,values};
  });

  function resultText(panel) {
    if (panel.kind === 'sample') return fill(t('readySampleInsight'),{value:number(panel.value)});
    if (panel.kind === 'rho') {
      const result = fill(t('rhoInsight'),{value:'ρ ≈ '+number(panel.value)});
      return panel.value === 0 ? result + ' ' + t('roundedZero') : result;
    }
    const winners = rows => {
      const maximum = Math.max(...rows.map(row=>row.value));
      return rows.filter(row => row.value === maximum);
    };
    if (panel.kind === 'matrix') {
      const groups = panel.rows.map(row=>{
        const top = winners(row.values);
        return label(row.label) + ' · ' + top.map(item=>label(item.label)).join(' / ') + ' ' + share(top[0].value);
      }).join(' · ');
      return fill(t('groupLeadersInsight'),{groups});
    }
    const top = winners(panel.rows);
    const names = top.map(row=>panel.kind === 'flow' ?
      [row.stress,row.genre,row.purpose].map(label).join(' → ') : label(row.label)).join(' / ');
    const key = {flow:'largestJointInsight',score:'highestMeanInsight',share:'largestShareInsight'}[panel.kind];
    return fill(t(key),{label:names,value:panel.kind==='score' ? number(top[0].value) : share(top[0].value)});
  }

  function chartOptions(key) {
    const formatShare = key === 'flow' && state.data?.review ? value=>value===0?'0%':share(value) : share;
    return {artistic,label,number,share:formatShare,t,key};
  }

  function showChartIndex() {
    paused = false;
    chartIndex.open = true;
    goTo(0,true);
    chartIndexSummary.focus({preventScroll:true});
    chartIndexSummary.scrollIntoView({block:'nearest',behavior:'instant'});
  }

  function updateChartIndex() {
    const entries = scenes.flatMap((scene,index)=>{
      if (!panels[index]) return [];
      const item = html('li');
      const button = html('button',scene.key === 'prologue' ? t('publishedSample') : tr(scene.title));
      button.type = 'button';
      button.addEventListener('click',()=>{
        paused = false;
        goTo(index);
      });
      item.append(button);
      return [item];
    });
    chartIndex.hidden = entries.length === 0;
    chartIndexSummary.textContent = fill(t('chartIndex'),{count:number(entries.length),total:number(scenes.length)});
    chartIndexList.replaceChildren(...entries);
  }

  function updateResults() {
    panels = scenes.map(scene=>panelFor(state.data,scene.key));
    articles.forEach(({insight,detail,values,methods},index)=>{
      const scene = scenes[index], panel = panels[index];
      const copy = panel ? resultText(panel) : t(missingPanelReason(state,scene.key));
      writeLabeled(insight,panel ? 'insight' : 'dataStatus',copy);
      const extra = state.data?.review && panel && reviewMethodKeys[scene.key];
      const method = extra ? [scene.key==='stress'?'':tr(scene.method),t(extra)].filter(Boolean).join(' ') : tr(scene.method);
      writeLabeled(methods,'methods',method);
      if (!panel && requiredData[scene.key]) {
        insight.append(html('span',t('chartMissing')+' · '+tr(requiredData[scene.key]),'sj-required-data'));
      }
      detail.hidden = !panel;
      if (panel) values.replaceChildren(journeyValues(panel,chartOptions(scene.key)));
      else values.replaceChildren();
    });
    updateChartIndex();
    renderScene();
  }

  function writeLabeled(node,key,value) {
    node.replaceChildren(html('strong',t(key)),document.createTextNode(' '+value));
  }

  function updateStatus() {
    const source = state.data?.review ? t('ownerReview') : state.data?.release.expandedAt ? t('expandedV2Live') : state.data?.baselineV2 ? t('baselineV2Live') :
      state.data?.version === 2 ? t('live') : state.data?.fallback ? t('v2Fallback') :
      state.data ? t('v1Fallback') : '';
    const parts = [source];
    if (state.error) parts.push(t(state.data ? 'stale' : state.error === 'schema' ? 'schemaError' : 'unavailable'));
    else if (!state.data) parts.push(t('loading'));
    else if (!state.data.release.ready) parts.push(t('insufficient'));
    const formatter = new Intl.DateTimeFormat(languages[language],{dateStyle:'short',timeStyle:'short'});
    for (const [key,date] of [['purposeSourceTime',state.data?.release.sourceModifiedAt],
      ['generatedAt',state.data?.release.generatedAt],['checked',state.checkedAt]]) {
      if (date) parts.push(t(key)+' '+formatter.format(new Date(date)));
    }
    const nextStatus = parts.filter(Boolean).join(' · ');
    if (lastStatus !== nextStatus) {
      lastStatus = nextStatus;
      status.textContent = nextStatus;
    }
    get('sj-refresh').disabled = state.pending;
    const retry = get('sj-stage-retry');
    if (retry) retry.disabled = state.pending;
    status.setAttribute('aria-busy',String(state.pending));
  }

  function renderScene() {
    const scene = scenes[shownIndex], panel = panels[shownIndex];
    stage.dataset.scene = scene.key;
    stage.dataset.view = artistic ? 'artistic' : 'precision';
    stage.dataset.motion = reduced || paused ? 'static' : 'running';
    stageTitle.textContent = scene.key === 'prologue' ? t('title') : tr(scene.title);
    get('sj-stage-kicker').textContent = scene.key === 'prologue' ? 'Sky of Listening' : tr(chapterFor(scene).title);
    get('sj-stage-subtitle').textContent = scene.key === 'prologue' ? t('subtitle') : '';
    chart.replaceChildren();
    const needsChart = scene.key !== 'prologue' && !panel;
    stage.dataset.panelState = panel ? 'ready' : missingPanelReason(state,scene.key);
    if (panel) chart.append(journeyChart(panel,chartOptions(scene.key)));
    else if (needsChart) {
      const empty = html('div',undefined,'sj-chart-empty');
      const reason = missingPanelReason(state,scene.key);
      empty.append(html('p',t(reason)));
      const requirement = requiredData[scene.key];
      if (requirement) empty.append(html('p',t('chartMissing')+' · '+tr(requirement),'sj-required-data'));
      if (panels.some(Boolean)) {
        empty.append(makeButton('sj-open-chart-index','openChartIndex',showChartIndex));
      } else if (state.error) {
        const retry = makeButton('sj-stage-retry','retry',()=>data.refresh());
        retry.disabled = state.pending;
        empty.append(retry);
      }
      chart.append(empty);
    }
    get('sj-artistic').hidden = needsChart;
    get('sj-precision').hidden = needsChart;
    const parts = [];
    if (scene.key === 'prologue') parts.push(t('illustration'));
    if (panel?.sample !== undefined) parts.push(t(state.data?.release.expandedAt?'minimumSample':'publishedSample') + ' ' + number(panel.sample));
    if (panel && artistic && scene.key === 'genres') parts.push(t('areaLegend'));
    if (panel && artistic && scene.key === 'flow') parts.push(t('flowLegend'));
    context.textContent = parts.join(' · ');
    get('sj-artistic').setAttribute('aria-pressed',String(artistic));
    get('sj-precision').setAttribute('aria-pressed',String(!artistic));
  }

  function updateControls() {
    const chapterIndex = chapters.indexOf(chapterFor(scenes[sceneIndex]));
    nav.value = chapters[chapterIndex].id;
    get('sj-skip').disabled = chapterIndex === chapters.length - 1;
    get('sj-pause').textContent = t(paused ? 'resume' : 'pause');
    get('sj-pause').setAttribute('aria-pressed',String(paused));
    get('sj-motion').setAttribute('aria-pressed',String(reduced));
    get('sj-motion').disabled = systemReduced;
    root.dataset.started = String(started);
    root.dataset.paused = String(paused);
  }

  function readScroll() {
    scrollFrame = 0;
    if (!active) return;
    const anchor = compactLayout.matches && !shortLayout.matches
      ? Math.min(innerHeight-12,stage.getBoundingClientRect().bottom+48) : innerHeight*.52;
    const rects = articles.map(({article})=>article.getBoundingClientRect());
    let index = 0;
    for (let i=1; i<rects.length && rects[i].top <= anchor; i++) index=i;
    sceneIndex = index;
    started ||= index > 0;
    const sectionProgress = clamp((anchor-rects[index].top)/Math.max(1,rects[index].height));
    const linear = (index + sectionProgress) / scenes.length;
    const progress = scenes.length === index+1 && rects[index].bottom <= innerHeight ? 100 :
      started ? Math.round(linear*100) : 0;
    if (get('sj-progress').value !== progress) get('sj-progress').value = progress;
    get('sj-progress-value').value = number(progress)+'%';
    updateControls();
    if (paused) return;
    if (shownIndex !== index) {
      shownIndex = index;
      renderScene();
    }
    const from = waypoints[scenes[Math.max(0,index-1)].key], to = waypoints[scenes[index].key];
    const fraction = index === 0 || reduced ? 1 : clamp((anchor-rects[index].top)/Math.min(230,rects[index].height*.6));
    const smooth = fraction*fraction*(3-2*fraction);
    camera(from.map((value,i)=>value+(to[i]-value)*smooth));
  }

  function scheduleScroll() {
    if (active && !scrollFrame) scrollFrame = requestAnimationFrame(readScroll);
  }

  function goTo(index, instant = false) {
    const {article,heading} = articles[index];
    started ||= index > 0;
    sceneIndex = index;
    heading.focus({preventScroll:true});
    article.scrollIntoView({block:'start',behavior:instant || reduced ? 'instant' : 'smooth'});
    scheduleScroll();
  }

  function firstScene(chapter) {
    return scenes.findIndex(scene=>scene.chapter===chapter);
  }

  function restart() {
    started = false;
    paused = false;
    sceneIndex = shownIndex = 0;
    renderScene();
    goTo(0,true);
  }

  function localize(index) {
    language=index;
    format = new Intl.NumberFormat(languages[index],{maximumFractionDigits:2});
    for (const node of document.querySelectorAll('[data-sj]')) node.textContent = t(node.dataset.sj);
    get('sj-chapter').replaceChildren(...chapters.map(chapter=>{
      const option = html('option',tr(chapter.title));
      option.value = chapter.id;
      return option;
    }));
    get('sj-start').textContent = t('start');
    get('sj-exit').textContent = t('exit');
    get('sj-refresh').textContent = t('refresh');
    const lastEvidence = articles.at(-1).article.evidence;
    lastEvidence.studyTitle.textContent = tr(research.title);
    lastEvidence.studyBody.textContent = tr(research.body);
    lastEvidence.studyLimit.textContent = tr(research.limit);
    lastEvidence.source.textContent = tr(research.sourceTitle);
    articles.forEach(({chapter,heading,question,body,limits,methods,summary},i)=>{
      const scene = scenes[i];
      chapter.textContent = tr(chapterFor(scene).title);
      heading.textContent = tr(scene.title);
      question.textContent = tr(scene.question);
      body.textContent = tr(scene.body);
      writeLabeled(limits,'limitations',tr(scene.limit));
      writeLabeled(methods,'methods',tr(scene.method));
      summary.textContent = t('exactValues');
    });
    updateResults();
    updateStatus();
    updateControls();
    scheduleScroll();
  }

  new ResizeObserver(([entry])=>{
    if (!active) return;
    const height = entry.target.getBoundingClientRect().height;
    if (height) root.style.setProperty('--sj-toolbar-height',height+'px');
    scheduleScroll();
  }).observe(root.querySelector('.sj-toolbar'));
  nav.addEventListener('change',()=>goTo(firstScene(nav.value)));
  get('sj-skip').onclick=()=>{
    const next = chapters.indexOf(chapterFor(scenes[sceneIndex])) + 1;
    if (chapters[next]) goTo(firstScene(chapters[next].id));
  };
  get('sj-restart').onclick = restart;
  get('sj-current').onclick = restart;
  get('sj-pause').onclick = ()=>{
    paused = !paused;
    if (paused) camera(null);
    else scheduleScroll();
    updateControls();
    renderScene();
  };
  get('sj-motion').onclick = ()=>setReduced(!reduced);
  get('sj-artistic').onclick = ()=>{artistic=true;renderScene();};
  get('sj-precision').onclick = ()=>{artistic=false;renderScene();};
  get('sj-music').onclick = ()=>free('music');
  get('sj-data').onclick = ()=>free('data');
  window.addEventListener('scroll',scheduleScroll,{passive:true});
  window.addEventListener('resize',scheduleScroll,{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if (active && !document.hidden) scheduleScroll();
  });

  data.subscribe(receive);

  return {
    enter({focus = true} = {}) {
      active = true;
      receive(data.state);
      sceneIndex = shownIndex = 0;
      started = paused = false;
      renderScene();
      updateControls();
      camera(waypoints.prologue);
      if (focus) stageTitle.focus({preventScroll:true});
      root.scrollIntoView({block:'start',behavior:'instant'});
      scheduleScroll();
      data.refreshIfDue();
    },
    leave() {
      active = false;
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
    },
    localize,
    motion(value,system) {
      reduced = value;
      systemReduced = system;
      updateControls();
      stage.dataset.motion = reduced || paused ? 'static' : 'running';
      scheduleScroll();
    },
  };
}
