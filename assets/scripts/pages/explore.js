import './research.js';
import {dataPlot, musicPlot} from '../charts/orbits.js';
import {catalogue, copy, modes} from '../i18n/explore.js';
import {languages} from '../i18n/languages.js';

const tabs = [...document.querySelectorAll('[role=tab]')];
const universeButtons = [...document.querySelectorAll('[data-universe]')];
const selection = document.querySelector('.selected-genre');
const choices = document.querySelector('.genre-choices');
const musicOrbit = document.getElementById('music-orbit');
const dataOrbit = document.getElementById('data-orbit');
const localIndex = () => Math.max(0,languages.indexOf(document.documentElement.lang));
const t = key => copy[key][localIndex()];
let selected = 'classical_piano';

function openTab(tab) {
  for (const item of tabs) {
    const active = item === tab;
    item.setAttribute('aria-selected',String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
}

tabs.forEach((tab,index) => {
  tab.addEventListener('click',() => openTab(tab));
  tab.addEventListener('keydown',event => {
    const target = {ArrowLeft:(index+tabs.length-1)%tabs.length,ArrowRight:(index+1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    openTab(tabs[target]);
    tabs[target].focus();
  });
});
const initial = tabs.find(tab => '#'+tab.getAttribute('aria-controls') === location.hash);
if (initial) openTab(initial);

for (const button of universeButtons) {
  button.addEventListener('click',() => {
    for (const item of universeButtons) {
      const active = item === button;
      item.setAttribute('aria-pressed',String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
  });
}

function renderMusic() {
  const language = localIndex();
  musicOrbit.innerHTML = musicPlot(selected, language);
  const previous = choices.querySelector(':focus')?.dataset.genre;
  choices.replaceChildren(...catalogue.map(([key,names]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.genre = key;
    button.setAttribute('aria-pressed',String(key === selected));
    button.textContent = names[language];
    return button;
  }));
  if (previous) choices.querySelector(`[data-genre="${previous}"]`)?.focus();
  selection.textContent = catalogue.find(([key]) => key===selected)[1][language];
}

function chooseGenre(event) {
  const button = event.target.closest('[data-genre]');
  if (!button) return;
  selected = button.dataset.genre;
  renderMusic();
}
choices.addEventListener('click',chooseGenre);
musicOrbit.addEventListener('click',chooseGenre);
dataOrbit.addEventListener('mhd:public-genres',({detail}) => {
  const {groups,sample} = detail;
  if (!groups.length) {
    dataOrbit.replaceChildren();
    return;
  }
  dataOrbit.innerHTML = dataPlot(groups, sample);
});

function localize() {
  const language = localIndex();
  tabs.forEach((tab,index) => {tab.textContent = modes[index][language];});
  tabs[0].parentElement.setAttribute('aria-label',t('modes'));
  document.querySelectorAll('[data-explore-text]').forEach(node => {node.textContent = t(node.dataset.exploreText);});
  renderMusic();
}
localize();
document.getElementById('language').addEventListener('change',localize);
