(() => {
  'use strict';
  const endpoint = 'https://script.google.com/macros/s/AKfycbzpEfaKZevo_1otzCwb3xPljmkdn2P97xR_fpjnqmKDFMBsqi7vYa4OEB7TjCfLn45N/exec?view=public-stats';
  const schema = 'music-healing-dna.public-summary.v1';
  const interval = 5 * 60 * 1000;
  const langCodes = ['ko','vi','en','zh','mn'];
  const translations = {
    heading:['공개 연구 결과','Kết quả khảo sát công khai','Public survey results','公开调查结果','Нийтийн судалгааны үр дүн'],
    sample:['공개 분석 응답','Phản hồi trong bản tổng hợp','Responses in the release','发布批次的回答数','Нийтэлсэн хариулт'],
    stress:['스트레스 점수','Điểm căng thẳng','Stress scores','压力评分','Стрессийн оноо'],
    minutes:['하루 음악 청취시간','Thời gian nghe nhạc mỗi ngày','Daily listening time','每日聆听时间','Өдөр тутмын сонсох хугацаа'],
    genres:['스트레스 상황에서 선택한 장르','Thể loại được chọn khi căng thẳng','Genres chosen when stressed','压力下选择的类型','Стресстэй үед сонгосон төрөл'],
    correlation:['청취시간과 스트레스의 순위 상관','Tương quan thứ hạng giữa thời gian nghe và căng thẳng','Rank correlation between listening time and stress','聆听时长与压力的秩相关','Сонсох хугацаа ба стрессийн эрэмбийн корреляц'],
    min:['분','phút','min','分钟','мин'],
    point:['점','điểm','points','分','оноо'],
    note:[
      '유효 응답 5건씩 반영합니다. 5건 미만 집단은 통합하며, 비율은 5%p 단위로 반올림합니다.',
      'Bản tổng hợp cập nhật theo lô 5 phản hồi hợp lệ. Nhóm dưới 5 được gộp, tỷ lệ làm tròn đến 5 điểm phần trăm.',
      'Releases include complete batches of five eligible responses. Small groups are pooled and shares are rounded to five percentage points.',
      '每五份有效回答更新一次。小于五份的组会合并，比例以五个百分点取整。',
      'Таван хүчинтэй хариулт бүрээр шинэчилнэ. Цөөн бүлгийг нэгтгэж, хувийг таван нэгжээр тоймлоно.'
    ],
    percentNote:['해당 문항에 적용되는 공개 표본에서 계산한 비율입니다.','Tỷ lệ tính trên mẫu công khai có câu trả lời phù hợp với câu hỏi này.',
      'Shares use applicable answers within the public sample.','比例基于公开样本中适用的回答。','Хувь нь нийтэлсэн түүврийн холбогдох хариултаар тооцогдсон.'],
    assocNote:['스피어만 ρ를 소수 첫째 자리로 반올림했습니다. 상관은 인과관계를 의미하지 않습니다.',
      'Spearman ρ được làm tròn đến một chữ số thập phân. Tương quan không chứng minh quan hệ nhân quả.',
      'Spearman’s ρ is rounded to one decimal. Correlation does not establish causation.',
      'Spearman ρ 保留一位小数。相关性不能证明因果关系。',
      'Спирмений ρ-г аравны нэгээр тоймлов. Хамаарал нь шалтгааныг нотлохгүй.'],
    available:['분석에 포함된 유효 응답','Phản hồi hợp lệ được đưa vào phân tích','Eligible responses included','纳入分析的有效回答','Шинжилгээнд орсон хүчинтэй хариулт'],
    loading:['공개 통계를 불러오는 중입니다.','Đang lấy số liệu công khai.','Loading public results.','正在读取公开结果。','Нийтэлсэн үр дүнг уншиж байна.'],
    unavailable:['공개 통계를 불러오지 못했습니다.','Chưa tải được số liệu công khai.','Public results could not be loaded.','无法读取公开结果。','Нийтэлсэн үр дүнг уншиж чадсангүй.'],
    stale:['현재 새로 고침할 수 없어 이전에 확인한 집계를 표시합니다.','Chưa làm mới được, đang hiển thị bản tổng hợp đã tải trước đó.','Refresh unavailable. Showing the last successfully loaded release.','暂时无法刷新，正在显示上次读取的结果。','Шинэчлэх боломжгүй. Өмнө уншсан үр дүнг харуулж байна.'],
    insufficient:['공개 기준을 충족하는 응답이 아직 부족합니다.','Chưa đủ phản hồi để hiển thị mục này theo ngưỡng công bố.','This measure does not yet meet the publication threshold.','该项回答暂未达到公布门槛。','Энэ үзүүлэлт нийтлэх босгод хараахан хүрээгүй.'],
  };
  const genres = {
    pop:['팝','Pop','Pop','流行','Поп'], ballad:['발라드','Ballad','Ballad','抒情','Баллад'],
    classical_piano:['클래식·피아노','Cổ điển · Piano','Classical · Piano','古典·钢琴','Сонгодог·Төгөлдөр хуур'],
    lofi_ambient:['로파이·앰비언트','Lo-fi · Ambient','Lo-fi · Ambient','Lo-fi·氛围','Lo-fi·Амбиент'],
    rock_metal:['록·메탈','Rock · Metal','Rock · Metal','摇滚·金属','Рок·Метал'],
    hiphop_rnb:['힙합·R&B','Hip-hop · R&B','Hip-hop · R&B','嘻哈·节奏布鲁斯','Хип хоп·R&B'],
    traditional:['전통 음악','Nhạc truyền thống','Traditional','传统音乐','Уламжлалт'],
    jazz_blues:['재즈·블루스','Jazz · Blues','Jazz · Blues','爵士·蓝调','Жазз·Блюз'],
    edm_electronic:['EDM·전자 음악','EDM · Điện tử','EDM · Electronic','EDM·电子','EDM·Электрон'],
    acoustic_folk:['어쿠스틱·포크','Acoustic · Folk','Acoustic · Folk','原声·民谣','Акустик·Фолк'],
    ost_soundtrack:['OST·사운드트랙','Nhạc phim','OST · Soundtrack','影视原声','Киноны хөгжим'],
    other:['기타','Thể loại khác','Other','其他','Бусад'],
    pooled:['소규모 장르 묶음','Các thể loại gộp','Pooled genres','合并类型','Нэгтгэсэн төрлүүд'],
  };
  const targets = [...document.querySelectorAll('[data-results]')];
  const status = document.getElementById('public-results-status');
  if (!targets.length) return;

  const keys = (value, expected) => value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === expected.length && expected.every(key => Object.hasOwn(value,key));
  const percentage = value => Number.isInteger(value) && value >= 0 && value <= 100 && value % 5 === 0;
  function validBands(rows, upper) {
    return Array.isArray(rows) && (rows.length === 0 || (rows.length >= 2 && rows.length <= 4 &&
      rows[0].from === 0 && rows[rows.length - 1].to === upper &&
      rows.every((v,i) => keys(v,['from','to','percent']) && Number.isInteger(v.from) && Number.isInteger(v.to) &&
        v.from <= v.to && (i === 0 || v.from === rows[i - 1].to + 1) && percentage(v.percent))));
  }
  function validResult(value) {
    return keys(value,['ok','schema','ready','sample','batch','stress','minutes','genres','correlation']) &&
      value.ok === true && value.schema === schema && typeof value.ready === 'boolean' &&
      Number.isSafeInteger(value.sample) && value.batch === 5 &&
      (value.ready ? value.sample >= 30 && value.sample % value.batch === 0 : value.sample === 0) &&
      validBands(value.stress,10) && validBands(value.minutes,1440) &&
      Array.isArray(value.genres) && value.genres.length <= Object.keys(genres).length &&
      value.genres.every(v => keys(v,['key','percent']) && Object.hasOwn(genres,v.key) && percentage(v.percent)) &&
      (value.correlation === null || (Number.isFinite(value.correlation) && Math.abs(value.correlation) <= 1));
  }

  let latest, pending = false, lastAttempt = 0, failed = false;
  const locale = () => langCodes.includes(document.documentElement.lang) ? document.documentElement.lang : 'ko';
  const t = key => translations[key][langCodes.indexOf(locale())];
  const fmt = (number, digits = 0) => new Intl.NumberFormat(locale(), {maximumFractionDigits:digits}).format(number);
  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }
  function chart(name, data) {
    if (!data.length) return [element('p','results-note',t('insufficient'))];
    const chartList = element('ul','result-bars');
    for (const part of data) {
      let text;
      if (name === 'genres') {
        text = genres[part.key][langCodes.indexOf(locale())];
      } else {
        const unit = name === 'minutes' ? t('min') : t('point');
        const band = part.from === part.to ? fmt(part.from) :
          name === 'minutes' && part.to === 1440 ? '≥ ' + fmt(part.from) : fmt(part.from) + '–' + fmt(part.to);
        text = band + ' ' + unit;
      }
      const label = element('span','result-name',text);
      const meter = element('meter');
      meter.max = 100;
      meter.value = part.percent;
      meter.setAttribute('aria-label',text);
      const number = element('strong','result-percent',part.percent === 0 ? '< 5%' : '≈ ' + fmt(part.percent) + '%');
      const row = element('li','result-bar');
      row.append(label,meter,number);
      chartList.append(row);
    }
    return [chartList,element('p','results-note',t('percentNote'))];
  }
  function render() {
    const heading = document.querySelector('[data-results-heading]');
    if (heading) heading.textContent = t('heading');
    if (status) {
      status.textContent = failed ? t(latest ? 'stale' : 'unavailable') : latest ? t(latest.ready ? 'note' : 'insufficient') : t('loading');
    }
    const orbit = document.getElementById('data-orbit');
    if (orbit) {
      const groups = (latest?.ready ? latest.genres : []).map(part => ({
        key: part.key,
        label: genres[part.key][langCodes.indexOf(locale())],
        percent: part.percent,
        share: part.percent === 0 ? '< 5%' : '≈ ' + fmt(part.percent) + '%',
      }));
      orbit.dispatchEvent(new CustomEvent('mhd:public-genres', {detail: {groups, sample: latest?.sample ?? 0}}));
    }
    for (const target of targets) {
      const name = target.dataset.results;
      const title = element('h2','result-title',t(name));
      if (!latest?.ready) {
        target.replaceChildren(title,element('p','results-note',t(failed?'unavailable':latest?'insufficient':'loading')));
        continue;
      }
      if (name === 'sample') {
        target.replaceChildren(title,element('strong','result-count',fmt(latest.sample)),element('p','results-note',t('available')));
      } else if (name === 'correlation') {
        target.replaceChildren(title,...(latest.correlation === null ? [element('p','results-note',t('insufficient'))] :
          [element('strong','result-count','ρ ≈ ' + fmt(latest.correlation,1)),element('p','results-note',t('assocNote'))]));
      } else {
        target.replaceChildren(title,...chart(name,latest[name]));
      }
    }
  }

  async function refresh() {
    if (document.hidden || pending) return;
    lastAttempt = Date.now();
    pending = true;
    const control = new AbortController();
    const timer = setTimeout(() => control.abort(), 12000);
    try {
      const response = await fetch(endpoint,{credentials:'omit',cache:'no-store',signal:control.signal});
      if (!response.ok) throw Error('HTTP');
      const values = await response.json();
      if (!validResult(values)) throw Error('Invalid public summary');
      latest = values;
      failed = false;
    } catch {
      failed = true;
    } finally {
      clearTimeout(timer);
      pending = false;
      render();
    }
  }

  render();
  refresh();
  setInterval(refresh, interval);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - lastAttempt >= interval) refresh();
  });
  document.getElementById('language')?.addEventListener('change',render);
})();
