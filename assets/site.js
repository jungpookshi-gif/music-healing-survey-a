(() => {
  'use strict';
  const languages = ['ko', 'vi', 'en', 'zh', 'mn'];
  const words = {
    skip:['본문으로 건너뛰기','Đến nội dung chính','Skip to content','跳到主要内容','Үндсэн агуулга руу'],
    nav:['주 메뉴','Điều hướng chính','Main navigation','主导航','Үндсэн цэс'],
    home:['홈','Trang chủ','Home','首页','Нүүр'],
    admin:['관리자','Quản trị','Admin','管理','Удирдлага'],
    startSurvey:['설문 시작','Bắt đầu khảo sát','Start the survey','开始问卷','Судалгааг эхлэх'],
    survey:['설문','Khảo sát','Survey','问卷','Асуулга'],
    explore:['탐색','Khám phá','Explore','探索','Судлах'],
    story:['데이터 스토리','Câu chuyện dữ liệu','Data Story','数据故事','Өгөгдлийн өгүүлэмж'],
    homeTitle:['음악을 듣는 마음','Âm nhạc trong đời sống','How we listen','我们如何听音乐','Бид хөгжим хэрхэн сонсдог вэ'],
    lead:['스트레스를 받을 때 어떤 음악을 찾나요? 지난 일주일의 청취 습관과 스스로 느낀 스트레스를 함께 살펴보는 연구입니다.',
      'Bạn tìm đến âm nhạc nào khi căng thẳng? Nghiên cứu này tìm hiểu thói quen nghe nhạc và mức căng thẳng tự báo cáo trong bảy ngày qua.',
      'What do you listen to when you feel stressed? This study looks at listening habits and self-reported stress over the past seven days.',
      '感到压力时，你会听什么音乐？本研究考察过去七天的音乐收听习惯和自报压力。',
      'Стресстэй үед та юу сонсдог вэ? Судалгаа сүүлийн долоо хоногийн сонсох дадал ба өөрийн үнэлсэн стрессийг авч үзнэ.'],
    surveyDetail:['자발적 설문에 참여하고 자신의 음악 청취 유형을 살펴보세요.','Tham gia khảo sát tự nguyện và xem kết quả về thói quen nghe của bạn.','Take the voluntary survey and see your own listening profile.','自愿参加问卷并了解自己的聆听特征。','Сайн дурын асуулгад оролцож өөрийн сонсох хэв маягийг харна уу.'],
    exploreDetail:['설문에 사용된 음악 장르와 청취 목적을 살펴보세요.','Xem các thể loại và mục đích nghe nhạc trong khảo sát.','Explore the music genres and listening purposes used in the survey.','了解问卷中的音乐类型与聆听目的。','Судалгаанд ашигласан хөгжмийн төрөл, сонсох зорилгыг судална уу.'],
    storyDetail:['연구 질문에서 분석 방법과 해석의 한계까지 따라가 보세요.','Đi từ câu hỏi nghiên cứu đến cách phân tích và giới hạn diễn giải.','Follow the research questions, analysis methods, and limits of interpretation.','从研究问题了解分析方法与解读局限。','Судалгааны асуултаас шинжилгээний арга ба тайлбарын хязгаарыг үзнэ үү.'],
    waiting:['공개 승인된 집계 결과가 준비되면 이곳에 표시됩니다.','Số liệu tổng hợp sẽ xuất hiện tại đây sau khi được duyệt công bố.','Approved aggregate results will appear here when available.','此处将在汇总结果获准公开后显示数据。','Нийтлэх зөвшөөрөлтэй нэгтгэсэн үр дүнг энд харуулна.'],
    taxonomy:['설문의 음악 장르','Thể loại trong bảng hỏi','Survey genres','问卷音乐类型','Судалгааны хөгжмийн төрлүүд'],
    taxonomyNote:['설문에서 선택할 수 있는 항목입니다.','Đây là các lựa chọn trong bảng hỏi.','These are the categories respondents can choose.','这些是问卷的可选类别。','Эдгээр нь асуулгын сонголтууд юм.'],
    genreList:['팝,발라드,클래식·피아노,록·메탈,힙합·랩,R&B·소울,로파이·칠,앰비언트·명상,재즈·블루스,EDM·전자 음악,어쿠스틱·포크,OST·사운드트랙,전통 음악',
      'Pop,Ballad,Cổ điển · Piano,Rock · Metal,Hip-hop · Rap,R&B · Soul,Lo-fi · Chill,Ambient · Thiền,Jazz · Blues,EDM · Điện tử,Acoustic · Folk,Nhạc phim,Nhạc truyền thống',
      'Pop,Ballad,Classical · Piano,Rock · Metal,Hip-hop · Rap,R&B · Soul,Lo-fi · Chill,Ambient · Meditation,Jazz · Blues,EDM · Electronic,Acoustic · Folk,OST · Soundtrack,Traditional music',
      '流行,抒情,古典·钢琴,摇滚·金属,嘻哈·说唱,节奏布鲁斯·灵魂乐,Lo-fi·Chill,氛围·冥想,爵士·蓝调,EDM·电子,原声·民谣,影视原声,传统音乐',
      'Поп,Баллад,Сонгодог·Төгөлдөр хуур,Рок·Метал,Хип хоп·Рэп,R&B·Соул,Lo-fi·Chill,Амбиент·Бясалгал,Жазз·Блюз,Электрон,Акустик·Фолк,Киноны хөгжим,Уламжлалт хөгжим'],
    purpose:['음악을 듣는 목적','Mục đích nghe nhạc','Listening purposes','聆听目的','Сонсох зорилго'],
    purposeList:['휴식,집중,활력,감정 해소,기분 전환,위로','Thư giãn,Tập trung,Năng lượng,Giải tỏa cảm xúc,Đổi tâm trạng,An ủi','Relaxation,Focus,Energy,Emotional release,Mood change,Comfort','放松,专注,增添活力,情绪释放,改善心情,安慰','Тайвшрах,Төвлөрөх,Эрч хүч,Сэтгэлээ гаргах,Сэтгэлээ сэргээх,Тайтгарах'],
    lockLabel:['관리자 전용 공간','Khu vực dành riêng cho quản trị viên','Owner-only workspace','管理员专用空间','Зөвхөн эзэмшигчийн орон зай'],
    lockHelp:['승인된 Google 계정만 연구 데이터에 접근할 수 있습니다. Google에서 계정을 확인합니다.','Chỉ tài khoản Google quản trị được phép xem dữ liệu nghiên cứu. Google sẽ xác minh tài khoản.','Research data is available to the authorized Google account. Google verifies the account.','仅获授权的 Google 账号可以访问研究数据。账号由 Google 验证。','Судалгааны өгөгдөлд зөвшөөрөлтэй Google бүртгэл нэвтэрнэ. Google бүртгэлийг шалгана.'],
    sign:['Google로 계속','Tiếp tục với Google','Continue with Google','使用 Google 继续','Google-ээр үргэлжлүүлэх'],
    back:['홈으로','Về trang chủ','Back to Home','返回首页','Нүүр хуудас руу'],
  };
  const methods = [
    ['최근 7일간의 청취 행동과 자기 보고 스트레스를 조사합니다.','Khảo sát ghi nhận thói quen nghe và căng thẳng tự báo cáo trong bảy ngày qua.','The survey captures listening habits and self-reported stress over seven days.','问卷记录过去七天的听音乐习惯和自报压力。','Сүүлийн долоо хоногийн сонсох дадал ба өөрийн үнэлсэн стрессийг судална.'],
    ['장르별로 선택된 응답 수와 해당 질문의 분석 대상 수를 비교합니다.','So sánh số lượt chọn thể loại với số phản hồi hợp lệ cho câu hỏi.','Compare genre selections with the number of eligible answers to the question.','将类型选择次数与该题的有效回答数比较。','Төрлийн сонголтыг тухайн асуултын хүчинтэй хариултын тоотой харьцуулна.'],
    ['0–10점 자기 보고 스트레스의 분포를 확인합니다.','Xem cách điểm căng thẳng tự báo cáo phân bố trên thang 0–10.','Examine the distribution of self-reported stress on a 0–10 scale.','观察 0–10 分自报压力的分布。','Өөрийн үнэлсэн стрессийн 0–10 онооны тархалтыг үзнэ.'],
    ['연령별 비교에서는 각 집단의 분모를 확인합니다. 공개 전 소규모 집단을 검토합니다.','Đối chiếu mẫu số từng nhóm tuổi và rà soát các nhóm ít người trước khi công bố.','Check the denominator for each age group and review small groups before publication.','比较年龄组时检查各组分母，发布前审查小样本。','Насны бүлэг бүрийн суурь тоог шалгаж, цөөн хариулттай бүлгийг нийтлэхээс өмнө хянана.'],
    ['문화권별 장르 분포는 집단 크기를 고려해 해석합니다.','Diễn giải lựa chọn thể loại theo bối cảnh văn hóa cùng quy mô nhóm.','Interpret genre choices by cultural background alongside group size.','结合组别大小解读不同文化背景下的类型选择。','Соёлын бүлгийн төрлийн сонголтыг бүлгийн хэмжээтэй хамт тайлбарлана.'],
    ['청취시간과 스트레스의 순위 상관을 비교합니다.','Dùng tương quan thứ hạng để xem thời gian nghe và căng thẳng liên hệ ra sao.','Use rank correlation to examine the association between listening time and stress.','用秩相关考察聆听时长与压力的关联。','Сонсох хугацаа ба стрессийн холбоог эрэмбийн корреляцаар шалгана.'],
    ['V3의 선택형 문항은 휴식부터 위로까지 여섯 가지 목적을 묻습니다.','Sáu câu tự nguyện của V3 hỏi về các mục đích từ thư giãn đến tìm sự an ủi.','The six optional V3 items cover purposes from relaxation to comfort.','V3 的六道可选题涵盖从放松到安慰的目的。','V3-ийн зургаан сонголттой асуулт тайвшралаас тайтгарал хүртэлх зорилгыг хамарна.'],
    ['자기 보고 설문을 해석할 때는 집단 크기와 표본 선택을 고려합니다. 상관만으로 인과관계를 추론할 수 없습니다.','Diễn giải khảo sát tự báo cáo cần xét quy mô và cách chọn mẫu. Tương quan không xác lập quan hệ nhân quả.','Interpret self-report results in light of sample size and selection. Correlation cannot establish causation.','解读自报结果时应考虑样本量和选择方式。相关性不能确定因果。','Өөрийн үнэлгээний үр дүнг түүврийн хэмжээ ба сонголтыг харгалзан тайлбарлана. Корреляц нь шалтгааныг тогтоохгүй.'],
  ];
  const selector = document.querySelector('#language');
  function update(preferred) {
    const lang = languages.includes(preferred) ? preferred : 'ko';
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
      el.textContent = el.dataset[languages[index]];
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
})();
