import {surveyWritesEnabled} from '../api/config.js';
import {requestSurvey} from '../api/survey.js';
import {personalRadar} from '../charts/personal-radar.js';
import {UX12B} from '../components/survey-settings.js';
import {genreColors, orbitColors} from '../design/chart-colors.js';
import {questionnaire as D, questionnaireLanguages} from '../i18n/survey.js';
import {messages, viewTitle} from '../i18n/survey-controls.js';

let lang=UX12B.lang,stage='welcome',answers={},consent=false;let cursor=0;const $=id=>document.getElementById(id);const L=a=>a[questionnaireLanguages.indexOf(lang)], t=k=>L(D.T[k]);const val=k=>answers[k]??null;const noGenre=()=>['never','no_stress'].includes(val('stress_frequency'));const noMusic=()=>val('purpose')==='none';const isScore=v=>Number.isInteger(v)&&v>=0&&v<=10;
const active=()=>D.Q.map((q,i)=>i).filter(i=>!noGenre()||![6,8].includes(i));const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const lab=(opts,v)=>v===null?t('missing'):L(D.O[opts].find(x=>x[0]===v)?.slice(1)||D.T.missing);const eCount=()=>D.E.filter(e=>isScore(val(e[0]))).length;
function moduleStatus(){return noMusic()?'not_applicable':eCount()===6?'complete':eCount()>0?'partial':'skipped'}
function setCore(k,v){const prior=val(k);answers[k]=v;if(k==='stress_frequency'){if(noGenre()){answers.stress_genre='none';answers.genre_like=null}else if(['never','no_stress'].includes(prior)){answers.stress_genre=null;answers.genre_like=null}}if(k==='stress_genre'&&prior!==v)answers.genre_like=null;if(k==='purpose'&&noMusic())D.E.forEach(e=>answers[e[0]]=null)}
function valid(q,v){if(v===null||v===undefined||v==='')return !q.required;if(q.type==='number')return Number.isInteger(v)&&v>=q.min&&v<=q.max;if(q.type==='scale')return isScore(v);return D.O[q.options].some(o=>o[0]===v)&&(q.key!=='stress_genre'||v!=='none')}
function btn(id,txt,cls=''){return `<button type="button" id="${id}" class="${cls}">${esc(txt)}</button>`}function bind(id,fn){if($(id))$(id).onclick=fn}function nav(next=true,skip=false){return `<div class="actions">${btn('back',t('back'),'ghost')}<span class="spacer"></span>${skip?btn('skip',t('skip'),'ghost'):''}${next?btn('next',t('next'),'primary'):''}</div>`}function head(k,title,p){return `<div class="eyebrow">${esc(k)}</div>${p===undefined?'':`<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><div style="width:${p}%"></div></div>`}<h1 tabindex="-1" id="heading">${esc(title)}</h1>`}function go(s,c=0){stage=s;cursor=c;render(true)}function focusHeading(){let h=$('heading');if(h)h.focus({preventScroll:true});window.scrollTo(0,0)}function clearAll(){answers={};consent=false;validatedPayload=null;submissionAttempted=false;receipt=null;submitStatus=null;go('welcome')}
function advanceCore(){let list=active(),idx=list.indexOf(cursor);if(idx<list.length-1)go('core',list[idx+1]);else go('module')}
function backCore(){let list=active(),idx=list.indexOf(cursor);if(idx>0)go('core',list[idx-1]);else go('welcome')}
function scoreMarkup(v){return `<div class="scale-value"><output id="rating" for="range numeric">${isScore(v)?v:'—'}</output><small> / 10</small></div><input class="scale-range ${isScore(v)?'':'unanswered'}" id="range" type="range" min="0" max="10" step="1" value="${isScore(v)?v:5}" aria-labelledby="heading" aria-valuetext="${esc(isScore(v)?String(v):t('missing'))}"><div class="ticks" aria-hidden="true">${Array.from({length:11},(_,i)=>`<span>${i}</span>`).join('')}</div>`}
function autoControl(){return `<label class="auto-option"><input id="autoAdvance" type="checkbox" ${autoAdvance?'checked':''}> ${esc(UX12B.text('슬라이더 선택 후 자동 이동','Tự chuyển câu sau khi chọn điểm','Advance automatically after selecting a score','选分后自动进入下一题','Оноо сонгосны дараа автоматаар шилжих'))}</label>`}function scoreEntry(v){return `<div class="score-entry"><label for="numeric">${esc(t('scoreEntry'))}</label><input id="numeric" class="num" type="number" min="0" max="10" step="1" inputmode="numeric" value="${isScore(v)?v:''}"></div><p class="scale-help">${esc(UX12B.text('점수를 선택한 후 다음 또는 Enter를 누르세요. 자동 이동을 켜면 슬라이더에서 손을 뗀 뒤 이동합니다.','Chọn điểm rồi nhấn Tiếp hoặc Enter. Khi bật tự chuyển, thả thanh trượt để sang câu sau.','Select a score and press Next or Enter. With auto-advance enabled, releasing the slider advances.','选择分数后按下一题或回车。启用自动前进时，松开滑块后进入下一题。','Оноо сонгоод Дараах эсвэл Enter дарна. Автомат шилжилт асаалттай бол гулсуурыг суллахад шилжинэ.'))}</p>`}
let autoAdvance=true;let advanceTimer;function cancelAdvance(){clearTimeout(advanceTimer)}
function bindScore(set,advance){const range=$('range'),numeric=$('numeric'),rating=$('rating');const auto=$('autoAdvance');if(auto)auto.onchange=()=>{cancelAdvance();autoAdvance=auto.checked};const update=(v)=>{set(v);rating.textContent=isScore(v)?v:'—';range.classList.toggle('unanswered',!isScore(v));range.setAttribute('aria-valuetext',isScore(v)?String(v):t('missing'));if(isScore(v))range.value=String(v)};range.oninput=()=>{cancelAdvance();numeric.value=range.value;update(Number(range.value))};range.onpointerdown=cancelAdvance;range.onpointercancel=cancelAdvance;range.onpointerup=()=>{range.oninput();const currentStage=stage,currentCursor=cursor;if(autoAdvance)advanceTimer=setTimeout(()=>{if(stage===currentStage&&cursor===currentCursor&&range.isConnected)advance()},650)};numeric.oninput=()=>{cancelAdvance();let raw=numeric.value;update(raw===''?null:Number(raw))};const enter=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();cancelAdvance();advance()}};range.onkeydown=numeric.onkeydown=enter;}

function showError(){ $('error').textContent=t('error') }
function render(focus=false){cancelAdvance();document.documentElement.lang=lang;$('lang').value=lang;$('side').textContent=t('intro');$('foot').textContent=t('local')+' · '+t('noaudio');$('clear').textContent=t('quit');$('clear').disabled=sending||(submissionAttempted&&!receipt);let p=$('panel');let h='';
if(stage==='welcome'){h=head(t('local'),t('hero'))+(surveyWritesEnabled?'':`<p class="notice preview-notice">${esc(messages('previewNotice'))}</p>`)+`<p>${esc(t('intro'))}</p><div class="notice">${esc(t('privacy'))}</div><label class="consent"><input type="checkbox" id="consent" ${consent?'checked':''}><span>${esc(t('consent'))}</span></label><div class="actions">${btn('start',t('start'),'primary')}</div>`;p.innerHTML=h;$('start').disabled=!consent;$('consent').onchange=e=>{consent=e.target.checked;$('start').disabled=!consent};bind('start',()=>go('core',0));}
else if(stage==='core'){let q=D.Q[cursor],v=val(q.key);h=head(`${t('core')} · A${String(cursor+1).padStart(2,'0')} / 10 · ${t(q.required?'required':'optional')}`,L(q.label),(cursor+1)*10);if(q.key==='stress_genre')h+=`<p>${esc(t('one'))}</p>`;if(q.type==='choice'){h+=`<div class="options">${D.O[q.options].filter(o=>q.key!=='stress_genre'||o[0]!=='none').map(o=>`<button class="opt ${v===o[0]?'selected':''}" data-choice="${o[0]}" aria-pressed="${v===o[0]}">${q.options==='genre'?`<span class="dot" style="background:${genreColors[o[0]]}"></span>`:''}${esc(L(o.slice(1)))}</button>`).join('')}</div>`}else if(q.type==='number'){h+=`<p>${t('range')} ${q.min}–${q.max}</p><input class="num" id="num" type="number" inputmode="numeric" min="${q.min}" max="${q.max}" step="1" value="${v??''}" aria-label="${esc(L(q.label))}">`}else{h+=scoreMarkup(v)+`<div class="anchors"><span>0 · ${esc(t(q.key==='genre_like'?'like0':'stress0'))}</span><span>10 · ${esc(t(q.key==='genre_like'?'like10':'stress10'))}</span></div>`+scoreEntry(v)+autoControl()}h+=`<div id="error" class="error" role="alert"></div>`+nav(q.type!=='choice'||v!==null,!q.required);p.innerHTML=h;bind('back',backCore);bind('skip',()=>{setCore(q.key,null);advanceCore()});p.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{setCore(q.key,b.dataset.choice);advanceCore()});if(q.type==='scale')bindScore(n=>setCore(q.key,n),()=>$('next').click());if(q.type==='number')$('num').oninput=e=>{extra.draftNumber=e.target.value};bind('next',()=>{let value=q.type==='number'?($('num').value===''?null:Number($('num').value)):val(q.key);if(!valid(q,value)){showError();return}setCore(q.key,value);advanceCore()});}
else if(stage==='module'){h=head(t('module'),t('emotion'))+`<p>${esc(t('eintro'))}</p>`+(noMusic()?`<div class="notice">${esc(t('noMusic'))}</div>`:'')+`<div class="actions">${btn('back',t('back'),'ghost')}<span class="spacer"></span>${noMusic()?btn('skipall',t('next'),'primary'):btn('skipall',t('skipall'),'ghost')+btn('startE',t('start'),'primary')}</div>`;p.innerHTML=h;bind('back',()=>go('core',10-1));bind('skipall',()=>{D.E.forEach(e=>answers[e[0]]=null);go('review')});bind('startE',()=>go('emotion',0));}
else if(stage==='emotion'){let e=D.E[cursor],v=val(e[0]);h=head(`${t('module')} · E0${cursor+1} / 6 · ${t('optional')}`,L(D.EP[cursor]),Math.round((cursor+1)/6*100))+`<p>${esc(t('eprompt'))}</p>`+scoreMarkup(v)+`<div class="anchors"><span>0 · ${esc(t('freq0'))}</span><span>${esc(t('mid'))}</span><span>10 · ${esc(t('freq10'))}</span></div>`+scoreEntry(v)+autoControl()+`<div id="error" class="error" role="alert"></div>`+nav(true,true);p.innerHTML=h;const advance=()=>cursor===5?go('review'):go('emotion',cursor+1);bind('back',()=>cursor===0?go('module'):go('emotion',cursor-1));bind('skip',()=>{answers[e[0]]=null;advance()});bind('next',()=>{if(!isScore(val(e[0]))){showError();return}advance()});bindScore(n=>answers[e[0]]=n,()=>$('next').click());}
else if(stage==='review'){h=head(t('local'),t('review'))+`<div class="review">${D.Q.map((q,i)=>{let v=val(q.key),s=([6,8].includes(i)&&noGenre())?t('na'):q.type==='choice'?lab(q.options,v):v===null?t('missing'):String(v);return `<div class="reviewrow"><span>A${String(i+1).padStart(2,'0')} · ${esc(L(q.label))}</span><strong>${esc(s)}</strong></div>`}).join('')}${D.E.map((e,i)=>`<div class="reviewrow"><span>E0${i+1} · ${esc(L(e.slice(1)))}</span><strong>${esc(noMusic()?t('na'):val(e[0])===null?t('missing'):val(e[0])+'/10')}</strong></div>`).join('')}</div><div class="notice">${esc(t('privacy'))}</div><p id="error" role="alert"></p><div class="actions">${btn('back',t('back'),'ghost')}<span class="spacer"></span>${btn('edit',t('edit'),'ghost')}${btn('finish',t('finish'),'primary')}</div>`;p.innerHTML=h;bind('back',()=>go(noMusic()||eCount()===0?'module':'emotion',noMusic()||eCount()===0?0:5));bind('edit',()=>go('core',0));bind('finish',()=>{let first=active().find(i=>!valid(D.Q[i],val(D.Q[i].key)));if(first!==undefined){go('core',first);showError();return}validateReview()});}
else if(stage==='result'){let g=val('stress_genre'),genre=lab('genre',g),c=genreColors[g] || orbitColors.gold;h=head(t('local'),t('result'))+`<div class="album" style="border-color:${c}"><div class="disc" aria-hidden="true"></div><div><div class="eyebrow">PERSONAL LISTENING DNA</div><p>${esc(t('genre'))}</p><h2 style="color:${c}">${esc(genre)}</h2><p>${esc(val('purpose')===null?t('missing'):lab('purpose',val('purpose')))}</p></div></div><div class="stats"><div class="stat"><small>${esc(t('stress'))}</small><b>${val('stress_week')}/10</b></div><div class="stat"><small>${esc(t('minutes'))}</small><b>${esc(val('listen_min')===null?'—':val('listen_min'))}</b></div></div><h2>${esc(t('emotion'))}</h2><p>${esc(t('answered'))}: ${eCount()}/6</p>`;if(eCount()===6){h+=personalRadar(D.E,val)}else h+=`<p>${esc(noMusic()?t('noMusic'):t('partial'))}</p>`;h+=D.E.map((e,i)=>`<div class="dimrow"><span>E0${i+1} · ${esc(L(e.slice(1)))}</span><div class="bar">${isScore(val(e[0]))?`<span style="width:${val(e[0])*10}%"></span>`:''}</div><strong>${isScore(val(e[0]))?val(e[0])+'/10':'—'}</strong></div>`).join('')+`<div class="notice">${esc(t('notclinical'))}</div><div id="survey-receipt" class="notice" role="status"></div><div class="actions">${btn('result-back',t('review'),'ghost')}<span class="spacer"></span>${btn('send-response',(surveyWritesEnabled?UX12B.text('응답 제출','Gửi phản hồi','Submit response','提交回答','Хариулт илгээх'):messages('previewAction')),'primary')}${btn('restart',t('restart'),'ghost')}</div>${receipt?`<div class="actions" id="post-submit-links"><a class="ghost" href="../explore/">${esc(viewTitle('explore'))}</a><a class="ghost" href="../story/">${esc(viewTitle('story'))}</a></div>`:''}`;p.innerHTML=h;
  $('result-back').hidden=submissionAttempted;
  $('send-response').hidden=Boolean(receipt);
  $('restart').hidden=!receipt;
  $('survey-receipt').textContent=receipt?messages(receipt.preview?'preview':'stored'):submitStatus?messages(submitStatus):t('saved');
  bind('result-back',()=>go('review'));
  bind('restart',clearAll);
  bind('send-response',submitResponse);
}
const pp=$('panel');if(['core','module','emotion','review'].includes(stage)){const list=active(),coreDone=stage==='core'?list.indexOf(cursor):list.length,emotionDone=stage==='emotion'?cursor:stage==='review'?6:0;const prog=document.createElement('div');prog.className='phase-progress';const q=UX12B.text;prog.innerHTML=`<div><span>${esc(q('기본 문항 (적용)','Câu chính áp dụng','Applicable core items','适用主问题','Хамаарах үндсэн асуулт'))}</span><b>${coreDone}/${list.length}</b><progress aria-label="${esc(q('기본 문항 진행','Tiến độ câu chính','Core progress','主问题进度','Үндсэн явц'))}" value="${coreDone}" max="${list.length}"></progress></div><div><span>${esc(q('선택 응답 수','Câu tự nguyện đã trả lời','Optional items answered','已回答自愿题','Хариулсан сайн дурын асуулт'))}</span><b>${eCount()}/6</b><progress aria-label="${esc(q('선택 문항 진행','Tiến độ tự nguyện','Optional progress','自愿问题进度','Сайн дурын явц'))}" value="${eCount()}" max="6"></progress></div>`;pp.prepend(prog)}if(['core','emotion'].includes(stage))pp.querySelector('.progress')?.remove();if(stage==='welcome'){let note=document.createElement('p');note.className='notice';note.textContent=UX12B.text('최근 7일의 경험을 기준으로 답해 주세요. 지금 재생되는 음악의 느낌을 평가하는 실험이 아닙니다.','Hãy trả lời dựa trên trải nghiệm 7 ngày qua, không dựa vào cảm xúc khi nghe nhạc trên trang. Đây không phải thí nghiệm.','Answer based on the past seven days, not how the current music makes you feel. This is not an experiment.','请根据过去七天的经历回答，而不是当前音乐带来的感受。这不是实验。','Сүүлийн долоо хоногийн туршлагаар хариулна уу. Одоогийн хөгжмийн мэдрэмжийг үнэлэх туршилт биш.');pp.querySelector('.consent').before(note)}if(focus)focusHeading();}
$('lang').onchange=e=>{if(stage==='core'&&D.Q[cursor].type==='number'&&$('num')){let raw=$('num').value;if(raw===''||valid(D.Q[cursor],Number(raw)))answers[D.Q[cursor].key]=raw===''?null:Number(raw)}lang=e.target.value;UX12B.set(lang);render()};$('clear').onclick=()=>{if(sending || (submissionAttempted && !receipt))return;if(stage==='welcome'||stage==='result'||confirm(UX12B.text('응답을 초기화할까요?','Xóa câu trả lời đang làm?','Discard current answers?','清除当前回答？','Одоогийн хариултыг арилгах уу?')))clearAll()};window.addEventListener('beforeunload',e=>{if(sending || (submissionAttempted && !receipt) || ['core','module','emotion','review'].includes(stage)){e.preventDefault();e.returnValue=''}});
let validatedPayload = null;
let submissionAttempted = false;
let receipt = null;
let submitStatus = null;
let sending = false;
let reviewVersion = 0;

function payloadForReview() {
  const keys = [...D.Q.map(question=>question.key), ...D.E.map(([key])=>key)];
  return {
    schema:'music-healing-survey-a/v3',
    id:crypto.randomUUID(),
    submittedAt:new Date().toISOString(),
    language:lang,
    consent,
    answers:Object.fromEntries(keys.map(key=>[key,val(key)])),
    details:{},
    survey_audio_mode:'optional_off_default',
    emotion_module_status:moduleStatus()
  };
}

async function validateReview() {
  const button = $('finish');
  button.disabled = true;
  const attempt = ++reviewVersion;
  try {
    const payload = payloadForReview();
    const result = await requestSurvey('validate', payload);
    if (!result.ok) throw Error('validation_rejected');
    if (attempt !== reviewVersion || stage !== 'review' || $('finish') !== button) return;
    validatedPayload = payload;
    go('result');
  } catch {
    if (attempt !== reviewVersion || $('finish') !== button) return;
    $('error').textContent = messages('unavailable');
  } finally {
    if ($('finish') === button) button.disabled = false;
  }
}

async function submitResponse() {
  if (sending || receipt || !validatedPayload) return;
  if (!surveyWritesEnabled) {
    receipt = {preview:true, stored:false};
    render();
    return;
  }
  submissionAttempted = true;
  sending = true;
  $('send-response').disabled = true;
  $('result-back').hidden = true;
  $('clear').disabled = true;
  $('lang').disabled = true;
  try {
    const response = await requestSurvey('submit', validatedPayload);
    if (response.ok) receipt = response;
    else submitStatus = response.error === 'writes_disabled' ? 'disabled' : 'retry';
  } catch {
    submitStatus = 'retry';
  } finally {
    sending = false;
    $('lang').disabled = false;
    render();
  }
}

render();
UX12B.boot();
