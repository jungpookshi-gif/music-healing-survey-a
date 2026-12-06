import {catalogueSchema, fields, snapshot} from '../../explore/sky/catalogue/catalogue.js';
import {genreKeys} from '../../explore/sky/genre-systems.js';
import {legalMedia, licenses, providers, sourceLink, statuses, vocals} from '../../explore/sky/catalogue/licenses.js';
import {SearchIndex} from '../../explore/sky/catalogue/search-index.js';
import {languages} from '../../assets/scripts/i18n/languages.js';
import {readImport} from './import.js';
import {acceptanceIndex,canApprove} from '../../explore/sky/catalogue/acceptance.js';
import {transitions} from './journal.js';
import {listMusicLibrary, openMusicLibrary, writeMusicLibrary} from './storage.js';

const labels = {
  back:['관리자 홈','Trang quản trị','Admin home','管理首页','Удирдлагын нүүр'],
  scope:['소유자 전용 · 이 브라우저에 저장됩니다. 백업을 내려받을 수 있습니다.','Chỉ chủ sở hữu · Lưu trong trình duyệt này. Có thể tải bản sao lưu.','Owner only · Saved in this browser. Export a backup to keep a copy.','仅限所有者 · 数据保存在此浏览器，可导出备份。','Зөвхөн эзэмшигч · Энэ хөтөчид хадгална. Нөөц хуулбар татаж болно.'],
  seed:['검토 후보 가져오기','Nhập ứng viên đã có nguồn','Import sourced candidates','导入已核源候选','Эх сурвалжтай сонголтыг оруулах'],
  import:['CSV / JSON 가져오기','Nhập CSV / JSON','Import CSV / JSON','导入 CSV / JSON','CSV / JSON оруулах'],
  backup:['관리용 백업','Sao lưu quản trị','Export manager backup','导出管理备份','Нөөц хуулбар татах'],
  export:['게시용 스냅샷 미리보기','Xem bản chuẩn bị xuất bản','Preview release snapshot','预览发布快照','Нийтлэх хувилбарыг урьдчилж харах'],
  download:['JSON 저장','Lưu JSON','Save JSON','保存 JSON','JSON хадгалах'],
  list:['목록','Danh mục','Catalogue','曲目目录','Каталог'],
  search:['검색','Tìm kiếm','Search','搜索','Хайх'],
  status:['상태','Trạng thái','Status','状态','Төлөв'],
  previous:['이전','Trước','Previous','上一页','Өмнөх'],
  next:['다음','Sau','Next','下一页','Дараах'],
  edit:['곡 편집','Sửa bài hát','Edit track','编辑曲目','Дуу засах'],
  new:['새 곡','Bài mới','New track','新建曲目','Шинэ дуу'],
  save:['저장','Lưu','Save','保存','Хадгалах'],
  apply:['상태 변경','Đổi trạng thái','Change status','更改状态','Төлөв өөрчлөх'],
  preview:['원본 음원 확인','Kiểm tra âm thanh','Check source audio','检查源音频','Эх аудио шалгах'],
  source:['원본 열기','Mở nguồn','Open source','打开来源','Эх сурвалж нээх'],
  batchApprove:['검증 완료 항목 일괄 승인','Duyệt các bài đã vượt QA','Approve verified tracks','批量批准已验证曲目','Баталгаажсан дууг зөвшөөрөх'],
  batchRelease:['승인 항목을 게시용에 추가','Đưa các bài đã duyệt vào bản xuất','Include approved tracks in snapshot','将已批准曲目纳入发布快照','Зөвшөөрсөн дууг хувилбарт нэмэх'],
  qa:['곡별 검증','Kiểm thử từng bài','Per-track QA','逐曲检查','Дуу бүрийг шалгах'],
  journal:['변경 이력','Nhật ký','Change history','更改历史','Өөрчлөлтийн түүх'],
  undo:['최근 작업 되돌리기','Hoàn tác thao tác cuối','Undo last action','撤销最近操作','Сүүлийн үйлдлийг буцаах'],
  done:['완료','Hoàn tất','Saved','已保存','Хадгаллаа'],
  loading:['음원 확인 중','Đang kiểm tra âm thanh','Checking audio','正在检查音频','Аудиог шалгаж байна'],
  playable:['재생 가능','Có thể phát','Playable','可播放','Тоглуулах боломжтой'],
  failed:['이 브라우저에서 재생할 수 없습니다.','Không thể phát trên trình duyệt này.','Unable to play in this browser.','此浏览器无法播放。','Энэ хөтөчид тоглуулах боломжгүй.'],
  linkOnly:['원본 페이지에서 확인하세요.','Kiểm tra tại trang nguồn.','Check playback at the source page.','请在来源页面检查播放。','Эх сурвалжийн хуудсанд шалгана уу.']
};
const statusLabels = {
  draft:['초안','Bản nháp','Draft','草稿','Ноорог'],
  pending:['검토 대기','Chờ duyệt','Pending Review','待审核','Хянахыг хүлээж буй'],
  approved:['승인','Đã duyệt','Approved','已批准','Зөвшөөрсөн'],
  failed:['검증 실패','Không đạt','Failed','检查未通过','Амжилтгүй'],
  'rights-pending':['권리 확인 중','Chờ xác minh quyền','Rights Pending','待确认权利','Эрх хүлээгдэж буй'],
  published:['게시용','Đã đưa vào bản xuất','Published in snapshot','已纳入发布快照','Нийтлэх хувилбарт орсон'],
  disabled:['비활성','Đã tắt','Disabled','已停用','Идэвхгүй']
};
const fieldsLabels = {
  id:'Track ID', title:'Title', artist:'Artist', genre:'Research genre', subgenre:'Subgenre',
  vocal:'Vocal type', language:'Vocal language (BCP 47)', bpm:'BPM', duration:'Duration (seconds)', culture:'Cultural origin', releaseYear:'Release year',
  provider:'Provider', sourceId:'Provider recording ID', sourceUrl:'Canonical source URL', mediaUrl:'Audio URL',
  licenseId:'License', licenseUrl:'License URL', attribution:'Attribution / credit',
  evidenceUrl:'Rights evidence URL', reviewedAt:'Review date (YYYY-MM-DD)', rightsNote:'Rights review note'
};
const get = id => document.getElementById(id);
const audio = get('audio'), editor = get('editor'), formFields = get('fields');
const pageSize = 24;
let db, records = [], listed = [], history = [], index = new SearchIndex([]), page = 0, editing = null, lang = 0;
let audioCheck = 0, evidence = new Map();
const t = key => (labels[key] || statusLabels[key])[lang];
const message = value => { get('message').textContent = value; };
const choices = {genre: genreKeys, vocal: vocals, provider: providers, licenseId: Object.keys(licenses)};

function labelStatus(element, values, includeAll) {
  const selected = element.value;
  const options = values.map(value => new Option(t(value), value));
  element.replaceChildren(...(includeAll ? [new Option('—', '')] : []), ...options);
  if (values.includes(selected)) element.value = selected;
}

for (const key of fields.filter(key => key !== 'status')) {
  const label = document.createElement('label'), name = document.createElement('span');
  const input = document.createElement(choices[key] ? 'select' : 'input');
  if (choices[key]) input.replaceChildren(...choices[key].map(value => new Option(value, value)));
  input.name = key;
  if (['id', 'title', 'artist'].includes(key)) input.required = true;
  name.textContent = fieldsLabels[key];
  label.append(name, input);
  formFields.append(label);
}

function clearAudio() {
  audioCheck++;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  audio.hidden = true;
}

function updateSource(track) {
  clearAudio();
  const link = sourceLink(track?.provider, track?.sourceUrl);
  if (link) get('source').href = link.href;
  else get('source').removeAttribute('href');
  get('source').hidden = !link;
  get('check').disabled = !link;
}

function edit(track) {
  editing = track ?? null;
  const defaults = {vocal: 'unknown', licenseId: 'unknown'};
  for (const key of Object.keys(fieldsLabels)) {
    editor.elements[key].value = track?.[key] ?? defaults[key] ?? choices[key]?.[0] ?? '';
  }
  editor.elements.id.readOnly = Boolean(track);
  labelStatus(get('transition'), track ? transitions[track.status] : []);
  get('apply').disabled = !track;
  get('transition').disabled = !track;
  const verified=track?evidence.get(track.id):null;
  get('verification').textContent=verified?[verified.outcome,verified.mode,verified.durationSec?verified.durationSec+' s':'',verified.reason||''].filter(Boolean).join(' · '):'';
  get('verification').hidden=!verified;
  updateSource(track);
}

function draw() {
  const pages = Math.max(1, Math.ceil(listed.length / pageSize));
  page = Math.min(page, pages - 1);
  get('tracks').replaceChildren(...listed.slice(page * pageSize, (page + 1) * pageSize).map(track => {
    const row = document.createElement('li'), button = document.createElement('button');
    button.type = 'button';
    button.dataset.id = track.id;
    button.textContent = [track.title, track.artist, t(track.status)].join(' · ');
    button.onclick = () => edit(track);
    row.append(button);
    return row;
  }));
  get('count').textContent = listed.length + ' / ' + records.length;
  get('page').textContent = (page + 1) + ' / ' + pages;
  get('previous').disabled = page === 0;
  get('next').disabled = page + 1 >= pages;
}

function filter() {
  const status = get('filter').value;
  listed = index.search({query: get('query').value}).filter(row => !status || row.status === status);
  page = 0;
  draw();
}

function localize() {
  const current = get('language').value;
  lang = Math.max(0, languages.indexOf(current));
  document.documentElement.lang = languages[lang];
  document.querySelectorAll('[data-t]').forEach(node => { node.textContent = t(node.dataset.t); });
  labelStatus(get('filter'), statuses, true);
  labelStatus(get('transition'), editing ? transitions[editing.status] : []);
  filter();
}

async function refresh(id) {
  const data = await listMusicLibrary(db);
  records = data.tracks;
  history = data.history;
  index = new SearchIndex(records);
  get('journal').replaceChildren(...history.map(entry => {
    const node = document.createElement('li');
    node.textContent = [entry.id, new Date(entry.at).toLocaleString(), entry.kind, entry.count].join(' · ');
    return node;
  }));
  get('batch-approve').disabled=!records.some(row=>row.status==='pending'&&canApprove(row,evidence.get(row.id)));
  get('batch-release').disabled=!records.some(row=>row.status==='approved'&&canApprove(row,evidence.get(row.id)));
  get('undo').disabled = !history.length || history[0].kind === 'undo';
  edit(records.find(track => track.id === id));
  filter();
}

async function act(task) {
  if (!db) return;
  try { await task(); }
  catch (error) { message(error.message); }
}

async function mutate(operation, id) {
  const result = await writeMusicLibrary(db, operation);
  get('snapshot').hidden = true;
  await refresh(id);
  message(t('done') + ' · ' + result.changes.length);
}

function saveFile(filename, data) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

get('new').onclick = () => edit(null);
get('query').oninput = get('filter').onchange = filter;
get('previous').onclick = () => { page--; draw(); };
get('next').onclick = () => { page++; draw(); };
get('language').onchange = () => {
  try { localStorage.setItem('mhd.language', get('language').value); } catch {}
  localize();
};
editor.onsubmit = event => {
  event.preventDefault();
  const record = Object.fromEntries(new FormData(editor));
  act(() => mutate({kind: 'edit', record, create: !editing, expected: editing}, record.id));
};
get('apply').onclick = () => {
  if (editing) act(() => mutate({kind: 'status', id: editing.id, status: get('transition').value, expected: editing, evidence}, editing.id));
};
for(const [button,from,to] of [['batch-approve','pending','approved'],['batch-release','approved','published']]){
  get(button).onclick=()=>act(()=>{
    const ids=records.filter(row=>row.status===from&&canApprove(row,evidence.get(row.id))).map(row=>row.id);
    return mutate({kind:'batch-status',ids,status:to,evidence},editing?.id);
  });
}
get('undo').onclick = () => act(() => mutate({kind: 'undo', eventId: history[0]?.id}));
get('import').onchange = event => act(async () => {
  const file = event.target.files[0];
  event.target.value = '';
  if (file) await mutate({kind: 'import', records: readImport(await file.text(), file.name.toLowerCase().endsWith('.json'))});
});
get('seed').onclick = () => act(async () => {
  const response = await fetch('./candidates.json', {credentials: 'same-origin'});
  if (!response.ok) throw Error('Sourced candidate file is unavailable');
  const known=new Set(records.map(row=>row.id));
  const rows = readImport(await response.text(), true).filter(row=>!known.has(row.id));
  if(!rows.length){message(t('done')+' · 0');return;}
  await mutate({kind: 'import', records: rows});
});
get('backup').onclick = () => saveFile('mhd-music-library-backup.json', {schema: catalogueSchema, tracks: records});
get('export').onclick = () => act(async () => {
  const payload = snapshot(records);
  get('snapshot').hidden = false;
  get('snapshot-count').textContent = String(payload.tracks.length);
  get('download').onclick = () => saveFile('mhd-music-release-review.json', payload);
});
get('check').onclick = () => {
  clearAudio();
  const media = editing?.provider === 'commons' ? legalMedia(editing) : null;
  if (!media) { message(t('linkOnly')); return; }
  const ticket = audioCheck;
  audio.hidden = false;
  audio.src = media;
  message(t('loading'));
  audio.play().then(() => { if (ticket === audioCheck) message(t('playable')); },
    () => { if (ticket === audioCheck) message(t('failed')); });
};
window.addEventListener('pagehide', clearAudio);
document.addEventListener('visibilitychange', () => { if (document.hidden) clearAudio(); });
try { get('language').value = localStorage.getItem('mhd.language') || 'ko'; } catch {}
if (!get('language').value) get('language').value = 'ko';
localize();
try {
  const result=await fetch('./acceptance.json',{credentials:'same-origin'}).catch(()=>null);
  if (result?.ok) evidence=acceptanceIndex(await result.json());
  db = await openMusicLibrary();
  await refresh();
} catch (error) { message(error.message); }
