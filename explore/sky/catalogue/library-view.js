import {resolveTrack} from './audio-provider.js';
import {SearchIndex} from './search-index.js';
import {starBudget} from './star-layout.js';

export const libraryText = {
  trackSearch:['곡·아티스트 검색','Tìm bài hát hoặc nghệ sĩ','Search track or artist','搜索曲目或艺人','Дуу, уран бүтээлч хайх'],
  artist:['아티스트','Nghệ sĩ','Artist','艺人','Уран бүтээлч'],
  subgenre:['하위 장르','Tiểu thể loại','Subgenre','子流派','Дэд төрөл'],
  vocalFilter:['보컬 유형','Giọng hát','Vocals','演唱类型','Дуу хоолой'],
  vocal:['보컬','Có lời','Vocal','有人声','Дуутай'],
  instrumental:['연주곡','Không lời','Instrumental','器乐','Хөгжим'],
  unknown:['미확인','Chưa rõ','Unknown','未知','Тодорхойгүй'],
  vocalLanguage:['보컬 언어','Ngôn ngữ hát','Vocal language','演唱语言','Дуулалтын хэл'],
  anything:['전체','Tất cả','All','全部','Бүгд'],
  source:['원본에서 듣기','Nghe tại nguồn','Listen at source','在来源播放','Эх сурвалжаас сонсох'],
  credits:['출처 및 이용 조건','Nguồn và điều khoản','Source and terms','来源与使用条款','Эх сурвалж ба нөхцөл'],
  trackEmpty:['일치하는 곡이 없습니다.','Không có bài phù hợp.','No matching tracks.','未找到匹配曲目。','Тохирох дуу олдсонгүй.'],
  catalogueError:['음악 카탈로그를 불러오지 못했습니다.','Không tải được danh mục nhạc.','Could not load music catalogue.','无法加载音乐目录。','Хөгжмийн жагсаалтыг ачаалж чадсангүй.']
};

export function createLibraryView({catalogue, player, get, tr, urls, onChange}) {
  const filters = ['artist', 'subgenre', 'language', 'vocal'];
  let index = new SearchIndex([]), results = [], page = 0, genre = null, revision = 0, capacity = 12, failed = false, pending = Promise.resolve();

  function fillSelect(element, values) {
    const previous = element.value;
    const options = values.map(value => new Option(element.id === 'track-vocal' ? tr(value) : value, value));
    element.replaceChildren(new Option(tr('anything'), ''), ...options);
    if (values.includes(previous)) element.value = previous;
  }

  function redraw() {
    const {artist, subgenre, language} = index.facets();
    fillSelect(get('track-artist'), artist);
    fillSelect(get('track-subgenre'), subgenre);
    fillSelect(get('track-language'), language);
    fillSelect(get('track-vocal'), ['vocal', 'instrumental', 'unknown']);
    get('track-query').placeholder = tr('trackSearch');
    render();
  }

  function render() {
    const visible = results.slice(page * capacity, (page + 1) * capacity);
    const selected = player.current();
    const source = selected ? urls(selected) : null;
    const playerActive = Boolean(source?.audio);
    get('audioPlayer').hidden = !playerActive;
    document.querySelector('.transport').hidden = !playerActive;
    document.querySelector('.volume-control').hidden = !playerActive;
    get('trackDetails').hidden = !selected;
    const list = get('trackList');
    // Update playback indicators without replacing focused buttons.
    const key = visible.map(item => item.id).join('|');
    if (list.dataset.pageKey !== key) {
      list.dataset.pageKey = key;
      list.replaceChildren(...visible.map((item, offset) => {
        const button = document.createElement('button');
        const name = document.createElement('span'), artist = document.createElement('small');
        name.textContent = item.title;
        artist.textContent = item.artist;
        button.type = 'button';
        button.className = 'track';
        button.dataset.track = item.id;
        button.append(name, artist);
        button.onclick = () => player.toggle(page * capacity + offset);
        return button;
      }));
    }
    for (const button of list.children) button.setAttribute('aria-pressed', String(button.dataset.track === selected?.id));
    const details = get('trackDetails');
    details.replaceChildren();
    if (selected) {
      const title = document.createElement('strong'), meta = document.createElement('p');
      title.textContent = selected.title;
      meta.textContent = [selected.artist, tr(selected.vocal), selected.language, selected.subgenre,
        selected.bpm ? selected.bpm + ' BPM' : null, selected.duration ? selected.duration.toFixed(1) + ' s' : null].filter(Boolean).join(' · ');
      details.append(title, meta);
      if (selected.preview) {
        const provenance = document.createElement('p');
        provenance.textContent = tr('provenance') + ' · ' + tr('privateAudio');
        details.append(provenance);
      } else if (source.source) {
        const links = document.createElement('p'), external = document.createElement('a');
        external.href = source.source;
        external.target = '_blank';
        external.rel = 'noopener noreferrer';
        external.textContent = playerActive ? tr('credits') : tr('source');
        links.append(selected.attribution + ' · ', external);
        if (selected.licenseUrl) {
          const licence = document.createElement('a');
          licence.href = selected.licenseUrl;
          licence.target = '_blank';
          licence.rel = 'noopener noreferrer';
          licence.textContent = selected.licenseId;
          links.append(' · ', licence);
        }
        details.append(links);
      }
    }
    const audioStatus = document.querySelector('[data-t="audio"]')?.nextElementSibling;
    if (audioStatus) audioStatus.textContent = results.length ? String(results.length) : tr('noAudio');
    const pages = Math.max(1, Math.ceil(results.length / capacity));
    get('track-pages').textContent = (page + 1) + ' / ' + pages + ' · ' + results.length;
    get('track-page-prev').disabled = page === 0;
    get('track-page-next').disabled = page + 1 >= pages;
    get('audioNotice').textContent = failed ? tr('catalogueError') : results.length ? '' : tr('trackEmpty');
  }

  function focusGroups() {
    const subgenre=get('track-subgenre').value, artist=get('track-artist').value;
    if (artist) return [];
    const field=subgenre?'artist':'subgenre';
    const counts=new Map();
    for(const row of results) if(row[field])counts.set(row[field],(counts.get(row[field])||0)+1);
    return [...counts].map(([label,count])=>({field,label,count}))
      .sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label)).slice(0,8);
  }
  function refine(cluster) {
    get('track-'+cluster.field).value=cluster.label;
    find();
  }
  function find() {
    page = 0;
    const options = Object.fromEntries(filters.map(key => [key, get('track-' + key).value]));
    results = index.search({...options, query: get('track-query').value});
    player.setTracks(results);
    onChange();
    render();
  }

  get('track-query').oninput = find;
  for (const key of filters) get('track-' + key).onchange = find;
  get('track-page-prev').onclick = () => { page--; onChange(); render(); };
  get('track-page-next').onclick = () => { page++; onChange(); render(); };

  async function select(key) {
    if (genre === key) return;
    const ticket = ++revision;
    genre = key;
    index = new SearchIndex([]);
    failed = false;
    redraw();
    find();
    let rows = [];
    try { rows = await catalogue.load(key); }
    catch { if (ticket === revision) failed = true; }
    if (ticket !== revision) return;
    index = new SearchIndex(rows);
    redraw();
    find();
  }

  function resize(width, height, detail) {
    const next = starBudget(width, height, detail);
    if (next === capacity) return;
    page = Math.floor(page * capacity / next);
    capacity = next;
    onChange();
    render();
  }

  return {select: key => { if (genre !== key) pending = select(key); return pending; }, pending: () => pending, render, redraw, resize, pageTracks: () => results.slice(page * capacity, (page + 1) * capacity),
    start: () => page * capacity, focusGroups, refine, urls};
}

export const trackUrls = track => resolveTrack(track, new URL('../', import.meta.url));
