import './research.js';
import {copy, modes} from '../i18n/explore.js';
import {languages} from '../i18n/languages.js';

const tabs = [...document.querySelectorAll('[role=tab]')];
const galaxy = document.getElementById('living-galaxy');
const fullSky = ['전체 화면에서 별지도 열기','Mở bản đồ sao riêng','Open the standalone sky','打开独立星图','Оддын зургийг тусад нь нээх'];
const sendToGalaxy = message => galaxy.contentWindow?.postMessage(message, location.origin);
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==galaxy.contentWindow)return;
  if(event.data?.type==='mhd:sky-height'&&Number.isFinite(event.data.height))
    galaxy.style.height = Math.max(560,Math.min(2800,event.data.height+2))+'px';
  if(event.data?.type==='mhd:sky-expanded')galaxy.classList.toggle('expanded-frame',event.data.expanded===true);
  if(event.data?.type==='mhd:sky-language'){
    const selector=document.getElementById('language');
    if(languages.includes(event.data.language)&&selector.value!==event.data.language){
      selector.value=event.data.language;
      selector.dispatchEvent(new Event('change'));
    }
  }
});
galaxy.addEventListener('load',()=>{
  sendToGalaxy({type:'mhd:sky-language',language:document.documentElement.lang});
  sendToGalaxy({type:'mhd:sky-visible',visible:document.getElementById('tab-genre').getAttribute('aria-selected')==='true'});
});

function openTab(tab) {
  for (const item of tabs) {
    const active = item === tab;
    item.setAttribute('aria-selected',String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
  sendToGalaxy({type:'mhd:sky-visible',visible:tab.id==='tab-genre'});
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

function localize() {
  const index=Math.max(0,languages.indexOf(document.documentElement.lang));
  tabs.forEach((tab,i)=>{tab.textContent=modes[i][index]});
  tabs[0].parentElement.setAttribute('aria-label',copy.modes[index]);
  document.querySelectorAll('[data-explore-text]').forEach(node=>{
    node.textContent=(node.dataset.exploreText==='fullSky'?fullSky:copy[node.dataset.exploreText])[index];
  });
  sendToGalaxy({type:'mhd:sky-language',language:languages[index]});
}
localize();
document.getElementById('language').addEventListener('change',localize);
