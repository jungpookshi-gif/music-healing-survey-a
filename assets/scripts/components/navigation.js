import {defaultLanguage, languages} from '../i18n/languages.js';
import {words} from '../i18n/site.js';
import {chapterTitles, methods} from '../i18n/story.js';

const selector = document.querySelector('#language');
function update(preferred) {
  const lang = languages.includes(preferred) ? preferred : defaultLanguage;
  const index = languages.indexOf(lang);
  const t = key => words[key][index];
  document.documentElement.lang = lang;
  selector.value = lang;
  document.querySelectorAll('[data-text]').forEach(el => { el.textContent = t(el.dataset.text); });
  document.querySelectorAll('[data-list]').forEach(el => el.replaceChildren(...t(el.dataset.list).split(',').map(item => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  })));
  document.querySelectorAll('[data-method]').forEach(el => { el.textContent = methods[Number(el.dataset.method)][index]; });
  document.querySelectorAll('[data-chapter-title]').forEach(el => {
    el.textContent = chapterTitles[Number(el.dataset.chapterTitle)][index];
  });
  document.querySelector('nav')?.setAttribute('aria-label', t('nav'));
}
let lang;
try { lang = localStorage.getItem('mhd.language'); } catch {}
update(lang);
selector.addEventListener('change', () => {
  update(selector.value);
  try { localStorage.setItem('mhd.language',selector.value); } catch {}
});
