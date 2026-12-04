(() => {
  'use strict';
  const modes = [["장르 우주", "Vũ trụ thể loại", "Genre Universe", "音乐类型宇宙", "Хөгжмийн төрлийн орчлон"], ["스트레스 궤도", "Quỹ đạo stress", "Stress Orbit", "压力轨道", "Стрессийн тойрог зам"], ["세대별 스펙트럼", "Phổ thế hệ", "Generation Spectrum", "世代频谱", "Үеийн спектр"], ["문화적 공명", "Cộng hưởng văn hóa", "Cultural Resonance", "文化共鸣", "Соёлын цуурай"], ["음악 청취 리듬", "Nhịp nghe nhạc", "Listening Rhythm", "听音乐节奏", "Хөгжим сонсох хэмнэл"], ["음악 감정 별자리", "Chòm sao cảm xúc", "Emotion Constellation", "音乐情感星图", "Хөгжмийн сэтгэл хөдлөлийн одны зураг"]];
  const catalogue = [["pop", "#B69AF4", ["팝", "Nhạc Pop", "Pop", "流行音乐", "Поп хөгжим"], ["팝", "Pop", "Pop", "流行", "Поп"]], ["ballad", "#EC9FBE", ["발라드", "Ballad / Nhạc trữ tình", "Ballad", "抒情歌曲", "Баллад"], ["발라드", "Ballad", "Ballad", "抒情", "Баллад"]], ["classical_piano", "#8DA6F5", ["클래식 / 피아노", "Nhạc cổ điển / Piano", "Classical / Piano", "古典音乐／钢琴音乐", "Сонгодог хөгжим / төгөлдөр хуур"], ["클래식", "Cổ điển", "Classical", "古典", "Сонгодог"]], ["rock_metal", "#EE8585", ["록 / 메탈", "Rock / Metal", "Rock / Metal", "摇滚／金属音乐", "Рок / метал"], ["록 / 메탈", "Rock", "Rock / Metal", "摇滚", "Рок"]], ["hiphop_rap", "#ECA76C", ["힙합 / 랩", "Hip-hop / Rap", "Hip-hop / Rap", "嘻哈／说唱", "Хип-хоп / рэп"], ["힙합 / 랩", "Hip-hop", "Hip-hop / Rap", "嘻哈", "Хип-хоп"]], ["rnb_soul", "#DB8EDC", ["알앤비 / 소울", "R&B / Soul", "R&B / Soul", "节奏布鲁斯／灵魂乐", "R&B / соул"], ["알앤비", "R&B", "R&B / Soul", "节奏布鲁斯", "R&B"]], ["lofi_chill", "#76C8E9", ["로파이 / 칠", "Lo-fi / Chill", "Lo-fi / Chill", "低保真音乐／Chill音乐", "Лоу-фай / чилл"], ["로파이", "Lo-fi", "Lo-fi / Chill", "低保真", "Лоу-фай"]], ["ambient_meditation", "#63D1C0", ["앰비언트 / 명상 음악", "Ambient / Nhạc thiền", "Ambient / Meditation", "氛围音乐／冥想音乐", "Эмбиент / бясалгалын хөгжим"], ["앰비언트", "Ambient", "Ambient", "氛围", "Эмбиент"]], ["jazz_blues", "#E5C36E", ["재즈 / 블루스", "Jazz / Blues", "Jazz / Blues", "爵士／布鲁斯", "Жазз / блюз"], ["재즈", "Jazz", "Jazz / Blues", "爵士", "Жазз"]], ["edm_electronic", "#6D9BE9", ["EDM / 전자 음악", "EDM / Nhạc điện tử", "EDM / Electronic", "电子舞曲／电子音乐", "EDM / электрон хөгжим"], ["EDM", "EDM", "EDM", "电子", "EDM"]], ["acoustic_folk", "#ACCB87", ["어쿠스틱 / 포크", "Acoustic / Folk", "Acoustic / Folk", "原声音乐／民谣", "Акустик / фолк хөгжим"], ["어쿠스틱", "Acoustic", "Acoustic", "民谣", "Акустик"]], ["ost_soundtrack", "#C8A2D4", ["OST / 사운드트랙", "Nhạc phim / Anime / Game", "OST / Soundtrack", "影视／动漫／游戏原声音乐", "Кино / анимэ / тоглоомын хөгжим"], ["OST", "OST", "OST", "原声", "OST"]], ["traditional", "#71BD9F", ["전통음악", "Nhạc truyền thống", "Traditional Music", "传统音乐", "Уламжлалт хөгжим"], ["전통음악", "Truyền thống", "Traditional", "传统", "Уламжлалт"]]];
  const languages = ['ko','vi','en','zh','mn'];
  const copy = {
    modes: ['탐색 모드','Chế độ khám phá','Explore modes','探索模式','Судлах горим'],
    music: ['음악 우주','Vũ trụ âm nhạc','Music Universe','音乐宇宙','Хөгжмийн орчлон'],
    data: ['데이터 우주','Vũ trụ dữ liệu','Data Universe','数据宇宙','Өгөгдлийн орчлон'],
    catalogue: ['13개 행성으로 설문에 사용된 장르를 둘러보세요.','Khám phá 13 thể loại trong khảo sát qua các hành tinh.','Explore the survey’s 13 music genres as planets.','通过十三颗行星探索问卷中的音乐类型。','Асуулгын 13 хөгжмийн төрлийг гарагуудаар судлаарай.'],
    dataNote: ['행성의 면적은 공개된 장르 비율에 비례합니다.','Diện tích hành tinh tỷ lệ với tỷ trọng thể loại đã công bố.','Planet areas represent the published genre shares.','行星面积代表已公布的类型占比。','Гарагийн талбай нь нийтэлсэн хөгжмийн төрлийн хувийг илтгэнэ.'],
    generation: ['참여자의 개인정보를 보호하기 위해 세대별 분포는 공개 집계에 포함하지 않습니다.','Phân bố theo nhóm tuổi được giữ riêng để bảo vệ người tham gia.','Age-group distributions are kept private to protect respondents.','为保护受访者，各年龄组的分布不予公开。','Оролцогчдыг хамгаалахын тулд насны бүлгийн тархалтыг нийтлэхгүй.'],
    culture: ['참여자의 개인정보를 보호하기 위해 문화권별 분포는 공개 집계에 포함하지 않습니다.','Phân bố theo nền văn hóa được giữ riêng để bảo vệ người tham gia.','Cultural-group distributions are kept private to protect respondents.','为保护受访者，各文化群体的分布不予公开。','Оролцогчдыг хамгаалахын тулд соёлын бүлгийн тархалтыг нийтлэхгүй.'],
    emotion: ['음악을 듣는 여섯 가지 목적입니다. 목적별 점수는 공개 집계에 포함되어 있지 않습니다.','Sáu mục đích nghe nhạc trong khảo sát. Bản công khai chưa có điểm cho từng mục đích.','The survey asks about six listening purposes. The public release does not include scores by purpose.','问卷涉及六种聆听目的。公开数据未包含各目的评分。','Асуулгад хөгжим сонсох зургаан зорилгыг асуусан. Нийтэлсэн үр дүнд зорилго тус бүрийн оноо ороогүй.'],
  };
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const universeButtons = [...document.querySelectorAll('[data-universe]')];
  const selection = document.querySelector('.selected-genre');
  const choices = document.querySelector('.genre-choices');
  const musicOrbit = document.getElementById('music-orbit');
  const dataOrbit = document.getElementById('data-orbit');
  const localIndex = () => Math.max(0,languages.indexOf(document.documentElement.lang));
  const t = key => copy[key][localIndex()];
  const escape = value => String(value).replace(/[&<>"']/g,char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const circle = (x,y,r,attributes) => `<circle cx="${x}" cy="${y}" r="${r}" ${attributes}/>`;
  const ray = (x,y,color) => `<line x1="400" y1="250" x2="${x}" y2="${y}" stroke="${color}" opacity=".24"/>`;
  const label = (x,y,value) => `<text x="${x}" y="${y}" text-anchor="middle" class="orbit-label">${escape(value)}</text>`;
  const stars = Array.from({length:270},(_,i) =>
    circle((i*137.518)%800,(i*83.17)%510,i%31===0?1.1:.5,`fill="#a6b4cf" opacity="${.07+(i%6)*.023}"`)).join('');
  const rings = [3,6,8,10].map(n =>
    `<ellipse cx="400" cy="250" rx="${305*n/10}" ry="${193*n/10}" fill="none" class="orbit-grid"/>`).join('');
  const plot = content => `<svg viewBox="0 0 800 510" aria-hidden="true">${stars}${rings}${content}</svg>`;
  const coordinates = (index,count) => {
    const angle = index * 2 * Math.PI / count - Math.PI / 2;
    return [400 + Math.cos(angle)*268, 250 + Math.sin(angle)*164, angle];
  };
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
    const bodies = catalogue.map(([key,color,names,shortNames],index) => {
      const [x,y,angle] = coordinates(index,catalogue.length);
      const active = key === selected;
      return `<g class="orbit-planet" data-genre="${key}"><title>${escape(names[language])}</title>` +
        ray(x,y,color) +
        circle(x,y,27,`fill="${color}" opacity="${active?.16:.06}"`) +
        circle(x,y,19,`class="planet-core" fill="${color}" fill-opacity="${active?.34:.16}" stroke="${color}" stroke-width="${active?2:1}"`) +
        circle(x,y,4,`fill="${color}"`) +
        label(400+Math.cos(angle)*320,254+Math.sin(angle)*208,shortNames[language]) + '</g>';
    }).join('');
    musicOrbit.innerHTML = plot(bodies + circle(400,250,44,'fill="#171b29" stroke="#dec79f"') + label(400,255,catalogue.length));
    const previous = choices.querySelector(':focus')?.dataset.genre;
    choices.replaceChildren(...catalogue.map(([key,,names]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.genre = key;
      button.setAttribute('aria-pressed',String(key === selected));
      button.textContent = names[language];
      return button;
    }));
    if (previous) choices.querySelector(`[data-genre="${previous}"]`)?.focus();
    selection.textContent = catalogue.find(([key]) => key===selected)[2][language];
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
    const bodies = groups.map(({key,percent,share,label:genre},i) => {
      const [x,y] = coordinates(i,groups.length);
      const color = catalogue.find(item => item[0] === key)?.[1] ?? '#b0bdd5';
      const radius = 52 * Math.sqrt(percent/100);
      return `<g><title>${escape(genre)} · ${escape(share)}</title>` + ray(x,y,color) +
        circle(x,y,radius,`fill="${color}" fill-opacity=".24" stroke="${color}" stroke-width="1.5"`) +
        label(x,y-7-radius,genre) + label(x,y+5,share) + '</g>';
    }).join('');
    dataOrbit.innerHTML = plot(bodies + circle(400,250,44,'fill="#171b29" stroke="#dec79f"') + label(400,255,'n = '+sample));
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
})();
