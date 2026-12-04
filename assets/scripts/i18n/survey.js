// The approved questionnaire stores its translations in vi, ko, en, zh, mn order.
export const questionnaireLanguages = ['vi','ko','en','zh','mn'];

export const questionnaire = {
  "Q": [
    {
      "key": "age",
      "type": "number",
      "required": true,
      "label": [
        "Bạn bao nhiêu tuổi (tính theo số năm tròn)?",
        "현재 만 나이는 몇 세입니까?",
        "What is your age in completed years?",
        "您的周岁年龄是多少？",
        "Та хэдэн настай вэ? Бүтэн насаа оруулна уу."
      ],
      "min": 18,
      "max": 65
    },
    {
      "key": "gender",
      "type": "choice",
      "required": true,
      "label": [
        "Bạn tự mô tả giới tính của mình như thế nào?",
        "본인의 성별을 어떻게 표현하시겠습니까?",
        "How do you describe your gender?",
        "您如何描述自己的性别？",
        "Та хүйсээ хэрхэн тодорхойлох вэ?"
      ],
      "options": "gender"
    },
    {
      "key": "culture",
      "type": "choice",
      "required": true,
      "label": [
        "Bạn thuộc nền văn hóa nào hoặc bạn đến từ quốc gia nào?",
        "어느 문화권에 속해 있거나 어느 나라 출신입니까?",
        "What is your cultural background or country of origin?",
        "您的文化背景是什么，或您来自哪个国家？",
        "Та ямар соёлын бүлэгт харьяалагддаг вэ, эсвэл аль улсаас гаралтай вэ?"
      ],
      "options": "culture"
    },
    {
      "key": "status",
      "type": "choice",
      "required": false,
      "label": [
        "Hiện bạn đang học tập hoặc làm công việc có thu nhập theo hình thức nào?",
        "현재 학업과 유급 근로 중 어디에 해당합니까?",
        "Which best describes your current study and paid work status?",
        "哪一项最符合您目前的学习和有偿工作情况？",
        "Суралцах болон цалинтай ажил эрхлэх байдлыг тань аль хариулт хамгийн сайн тодорхойлох вэ?"
      ],
      "options": "status"
    },
    {
      "key": "listen_min",
      "type": "number",
      "required": false,
      "label": [
        "Trong 7 ngày qua, trung bình mỗi ngày bạn nghe nhạc bao nhiêu phút? Tính cả ngày không nghe.",
        "지난 7일간 하루 평균 몇 분 음악을 들었습니까? 듣지 않은 날도 포함해 주세요.",
        "Over the past 7 days, how many minutes per day did you listen to music on average? Include days with no listening.",
        "过去7天，您平均每天听多少分钟音乐？请把没有听音乐的日子也计算在内。",
        "Өнгөрсөн 7 хоногт та өдөрт дунджаар хэдэн минут хөгжим сонссон бэ? Хөгжим сонсоогүй өдрүүдийг ч тооцно уу."
      ],
      "min": 0,
      "max": 1440
    },
    {
      "key": "stress_frequency",
      "type": "choice",
      "required": true,
      "label": [
        "Trong 7 ngày qua, khi cảm thấy căng thẳng, bạn nghe nhạc thường xuyên đến mức nào?",
        "지난 7일간 스트레스를 느꼈을 때 얼마나 자주 음악을 들었습니까?",
        "Over the past 7 days, how often did you listen to music when you felt stressed?",
        "过去7天，当您感到压力时，您听音乐的频率如何？",
        "Өнгөрсөн 7 хоногт та стресстэй үедээ хэр олон удаа хөгжим сонссон бэ?"
      ],
      "options": "stress_frequency"
    },
    {
      "key": "stress_genre",
      "type": "choice",
      "required": true,
      "label": [
        "Trong những lúc căng thẳng đó, bạn nghe thể loại nào nhiều nhất?",
        "그렇게 스트레스를 느꼈을 때 가장 많이 들은 장르는 무엇입니까?",
        "During those stressful moments, which genre did you listen to most?",
        "在这些感到压力的时刻，您最常听哪类音乐？",
        "Тухайн стресстэй үед та ямар төрлийн хөгжим хамгийн их сонссон бэ?"
      ],
      "options": "genre"
    },
    {
      "key": "purpose",
      "type": "choice",
      "required": false,
      "label": [
        "Trong 7 ngày qua, lý do chính bạn nghe nhạc là gì?",
        "지난 7일간 음악을 들은 주된 이유는 무엇입니까?",
        "What was your main reason for listening to music over the past 7 days?",
        "过去7天，您听音乐的主要原因是什么？",
        "Өнгөрсөн 7 хоногт хөгжим сонссон гол шалтгаан тань юу байсан бэ?"
      ],
      "options": "purpose"
    },
    {
      "key": "genre_like",
      "type": "scale",
      "required": true,
      "label": [
        "Bạn thích thể loại đã chọn ở câu 7 đến mức nào?",
        "7번에서 선택한 음악 장르를 얼마나 좋아합니까?",
        "How much do you like the genre you chose in question 7?",
        "您有多喜欢第7题所选的音乐类型？",
        "Та 7-р асуултад сонгосон хөгжмийн төрөлдөө хэр дуртай вэ?"
      ]
    },
    {
      "key": "stress_week",
      "type": "scale",
      "required": true,
      "label": [
        "Nhìn chung, trong 7 ngày qua, mức căng thẳng bạn cảm nhận là bao nhiêu?",
        "지난 7일을 전반적으로 돌아볼 때, 체감한 스트레스는 어느 정도였습니까?",
        "Overall, how much stress did you feel over the past 7 days?",
        "总体而言，过去7天您感受到的压力有多大？",
        "Ерөнхийдөө өнгөрсөн 7 хоногт та хэр их стресс мэдэрсэн бэ?"
      ]
    }
  ],
  "O": {
    "gender": [
      [
        "female",
        "Nữ",
        "여성",
        "Female",
        "女性",
        "Эмэгтэй"
      ],
      [
        "male",
        "Nam",
        "남성",
        "Male",
        "男性",
        "Эрэгтэй"
      ],
      [
        "nonbinary",
        "Phi nhị nguyên",
        "논바이너리",
        "Nonbinary",
        "非二元性别",
        "Хоёртын бус хүйс"
      ],
      [
        "other",
        "Khác",
        "기타",
        "Other",
        "其他",
        "Бусад"
      ],
      [
        "na",
        "Không trả lời",
        "응답하지 않음",
        "Prefer not to answer",
        "不回答",
        "Хариулахгүй"
      ]
    ],
    "culture": [
      [
        "vn",
        "Việt Nam",
        "베트남",
        "Vietnam",
        "越南",
        "Вьетнам"
      ],
      [
        "kr",
        "Hàn Quốc",
        "한국",
        "South Korea",
        "韩国",
        "Өмнөд Солонгос"
      ],
      [
        "cn",
        "Trung Quốc",
        "중국",
        "China",
        "中国",
        "Хятад"
      ],
      [
        "mn",
        "Mông Cổ",
        "몽골",
        "Mongolia",
        "蒙古国",
        "Монгол"
      ],
      [
        "mm",
        "Myanmar",
        "미얀마",
        "Myanmar",
        "缅甸",
        "Мьянмар"
      ],
      [
        "np",
        "Nepal",
        "네팔",
        "Nepal",
        "尼泊尔",
        "Балба"
      ],
      [
        "other",
        "Khác",
        "기타",
        "Other",
        "其他",
        "Бусад"
      ],
      [
        "na",
        "Không trả lời",
        "응답하지 않음",
        "Prefer not to answer",
        "不回答",
        "Хариулахгүй"
      ]
    ],
    "status": [
      [
        "student",
        "Chỉ đi học",
        "학업만",
        "Study only",
        "仅学习",
        "Зөвхөн суралцдаг"
      ],
      [
        "work",
        "Chỉ đi làm",
        "유급 근로만",
        "Paid work only",
        "仅从事有偿工作",
        "Зөвхөн цалинтай ажил эрхэлдэг"
      ],
      [
        "both",
        "Vừa học vừa làm",
        "학업과 근로 병행",
        "Studying and working",
        "半工半读",
        "Суралцахын зэрэгцээ цалинтай ажил эрхэлдэг"
      ],
      [
        "neither",
        "Không học và không làm công việc có thu nhập",
        "학업·유급 근로 모두 해당 없음",
        "Neither studying nor in paid work",
        "目前既未学习也未从事有偿工作",
        "Суралцдаггүй, цалинтай ажил эрхэлдэггүй"
      ],
      [
        "other",
        "Khác",
        "기타",
        "Other",
        "其他",
        "Бусад"
      ]
    ],
    "stress_frequency": [
      [
        "never",
        "Không bao giờ",
        "전혀 없음",
        "Never",
        "从不",
        "Огт сонсоогүй"
      ],
      [
        "rarely",
        "Hiếm khi",
        "드물게",
        "Rarely",
        "很少",
        "Ховор"
      ],
      [
        "sometimes",
        "Thỉnh thoảng",
        "가끔",
        "Sometimes",
        "有时",
        "Заримдаа"
      ],
      [
        "often",
        "Thường xuyên",
        "자주",
        "Often",
        "经常",
        "Байнга шахуу"
      ],
      [
        "always",
        "Luôn luôn",
        "항상",
        "Always",
        "总是",
        "Үргэлж"
      ],
      [
        "no_stress",
        "Không cảm thấy căng thẳng trong 7 ngày qua",
        "지난 7일간 스트레스를 느끼지 않음",
        "I did not feel stressed in the past 7 days",
        "过去7天没有感到压力",
        "Өнгөрсөн 7 хоногт стресс мэдрээгүй"
      ]
    ],
    "genre": [
      [
        "pop",
        "Nhạc Pop",
        "팝",
        "Pop",
        "流行音乐",
        "Поп хөгжим"
      ],
      [
        "ballad",
        "Ballad / Nhạc trữ tình",
        "발라드",
        "Ballad",
        "抒情歌曲",
        "Баллад"
      ],
      [
        "classical_piano",
        "Nhạc cổ điển / Piano",
        "클래식 / 피아노",
        "Classical / Piano",
        "古典音乐／钢琴音乐",
        "Сонгодог хөгжим / төгөлдөр хуур"
      ],
      [
        "rock_metal",
        "Rock / Metal",
        "록 / 메탈",
        "Rock / Metal",
        "摇滚／金属音乐",
        "Рок / метал"
      ],
      [
        "hiphop_rap",
        "Hip-hop / Rap",
        "힙합 / 랩",
        "Hip-hop / Rap",
        "嘻哈／说唱",
        "Хип-хоп / рэп"
      ],
      [
        "rnb_soul",
        "R&B / Soul",
        "알앤비 / 소울",
        "R&B / Soul",
        "节奏布鲁斯／灵魂乐",
        "R&B / соул"
      ],
      [
        "lofi_chill",
        "Lo-fi / Chill",
        "로파이 / 칠",
        "Lo-fi / Chill",
        "低保真音乐／Chill音乐",
        "Лоу-фай / чилл"
      ],
      [
        "ambient_meditation",
        "Ambient / Nhạc thiền",
        "앰비언트 / 명상 음악",
        "Ambient / Meditation",
        "氛围音乐／冥想音乐",
        "Эмбиент / бясалгалын хөгжим"
      ],
      [
        "jazz_blues",
        "Jazz / Blues",
        "재즈 / 블루스",
        "Jazz / Blues",
        "爵士／布鲁斯",
        "Жазз / блюз"
      ],
      [
        "edm_electronic",
        "EDM / Nhạc điện tử",
        "EDM / 전자 음악",
        "EDM / Electronic",
        "电子舞曲／电子音乐",
        "EDM / электрон хөгжим"
      ],
      [
        "acoustic_folk",
        "Acoustic / Folk",
        "어쿠스틱 / 포크",
        "Acoustic / Folk",
        "原声音乐／民谣",
        "Акустик / фолк хөгжим"
      ],
      [
        "ost_soundtrack",
        "Nhạc phim / Anime / Game",
        "OST / 사운드트랙",
        "OST / Soundtrack",
        "影视／动漫／游戏原声音乐",
        "Кино / анимэ / тоглоомын хөгжим"
      ],
      [
        "traditional",
        "Nhạc truyền thống",
        "전통음악",
        "Traditional Music",
        "传统音乐",
        "Уламжлалт хөгжим"
      ],
      [
        "other",
        "Thể loại khác",
        "기타",
        "Other",
        "其他",
        "Бусад"
      ],
      [
        "none",
        "Không áp dụng",
        "해당 없음",
        "Not applicable",
        "不适用",
        "Хамаарахгүй"
      ]
    ],
    "purpose": [
      [
        "destress",
        "Giảm stress",
        "스트레스 완화",
        "Reduce stress",
        "减轻压力",
        "Стрессээ багасгах"
      ],
      [
        "study_work",
        "Học / làm",
        "공부 / 업무",
        "Study / work",
        "学习／工作",
        "Хичээл хийх / ажиллах"
      ],
      [
        "sleep",
        "Ngủ",
        "수면",
        "Sleep",
        "睡眠",
        "Унтах"
      ],
      [
        "commute",
        "Đi lại",
        "이동",
        "Travel / commute",
        "出行",
        "Замд явах"
      ],
      [
        "entertain",
        "Giải trí",
        "오락",
        "Entertainment",
        "娱乐",
        "Зугаацах"
      ],
      [
        "other",
        "Khác",
        "기타",
        "Other",
        "其他",
        "Бусад"
      ],
      [
        "none",
        "Không nghe nhạc trong 7 ngày qua",
        "지난 7일간 음악을 듣지 않음",
        "I did not listen to music in the past 7 days",
        "过去7天没有听音乐",
        "Өнгөрсөн 7 хоногт хөгжим сонсоогүй"
      ]
    ]
  },
  "E": [
    [
      "emotion_relax",
      "Thư giãn",
      "휴식·안정",
      "Relaxation",
      "放松",
      "Тайвшрах"
    ],
    [
      "emotion_focus",
      "Tập trung",
      "집중·몰입",
      "Focus",
      "专注",
      "Төвлөрөх"
    ],
    [
      "emotion_energy",
      "Năng lượng",
      "활력",
      "Energy",
      "活力",
      "Эрч хүч"
    ],
    [
      "emotion_release",
      "Giải tỏa cảm xúc",
      "감정 해소",
      "Emotional release",
      "情绪释放",
      "Сэтгэл хөдлөлөө гаргах"
    ],
    [
      "emotion_mood",
      "Cải thiện tâm trạng",
      "기분 전환",
      "Mood improvement",
      "改善心情",
      "Сэтгэл санаагаа сайжруулах"
    ],
    [
      "emotion_comfort",
      "An ủi",
      "위로",
      "Comfort",
      "获得安慰",
      "Тайтгарах"
    ]
  ],
  "EP": [
    [
      "Để bình tĩnh và thư giãn",
      "마음을 진정시키고 휴식을 취하기 위해",
      "To calm down and relax",
      "为了平静下来并放松",
      "Тайвширч, амрахын тулд"
    ],
    [
      "Để tập trung học tập hoặc làm việc",
      "공부나 업무에 집중하기 위해",
      "To focus on studying or working",
      "为了专注学习或工作",
      "Хичээл эсвэл ажилдаа төвлөрөхийн тулд"
    ],
    [
      "Để có thêm năng lượng và động lực",
      "활력과 의욕을 얻기 위해",
      "To gain energy and motivation",
      "为了获得活力和动力",
      "Эрч хүч, урам зориг авахын тулд"
    ],
    [
      "Để bộc lộ hoặc giải tỏa cảm xúc",
      "자신의 감정을 표출하거나 해소하기 위해",
      "To express or release emotions",
      "为了表达或释放情绪",
      "Сэтгэл хөдлөлөө илэрхийлэх эсвэл тайлахын тулд"
    ],
    [
      "Để cải thiện tâm trạng",
      "기분을 더 좋게 만들기 위해",
      "To improve my mood",
      "为了改善心情",
      "Сэтгэл санаагаа сайжруулахын тулд"
    ],
    [
      "Để tìm sự an ủi khi gặp khó khăn",
      "힘들 때 위로를 얻기 위해",
      "To find comfort during difficult times",
      "为了在困难时获得安慰",
      "Хэцүү үед тайтгарах зорилгоор"
    ]
  ],
  "T": {
    "local": [
      "KHẢO SÁT ĐỘC LẬP",
      "독립 설문",
      "INDEPENDENT SURVEY",
      "独立问卷",
      "БИЕ ДААСАН СУДАЛГАА"
    ],
    "hero": [
      "Âm nhạc trong cuộc sống của bạn",
      "당신의 일상 속 음악",
      "Music in your everyday life",
      "日常生活中的音乐",
      "Таны өдөр тутмын амьдрал дахь хөгжим"
    ],
    "intro": [
      "Khám phá thói quen nghe nhạc và cảm nhận stress trong 7 ngày qua. 10 câu hỏi chính và 6 câu tự nguyện.",
      "지난 7일간의 음악 청취 습관과 체감 스트레스를 살펴봅니다. 기본 10문항과 선택 6문항입니다.",
      "Explore listening habits and perceived stress over the past 7 days. 10 core questions and 6 optional items.",
      "了解过去7天的听音乐习惯和自我感知压力。10道核心题及6道选答题。",
      "Өнгөрсөн 7 хоногийн хөгжим сонсох дадал ба мэдэрсэн стрессээ судална. Үндсэн 10, нэмэлт 6 асуулт."
    ],
    "privacy": [
      "Câu trả lời được xác thực trước. Chỉ khi bạn chọn Gửi phản hồi, dữ liệu mới được lưu cho nghiên cứu. Trang không yêu cầu tên.",
      "응답을 먼저 검증합니다. 응답 제출을 선택한 경우에만 연구용으로 저장됩니다. 이름은 받지 않습니다.",
      "Answers are validated first. They are saved for research only if you select Submit response. The survey does not ask for your name.",
      "先验证答案。只有选择“提交回答”后，答案才会保存用于研究。问卷不收集姓名。",
      "Эхлээд хариултыг шалгана. Хариулт илгээхийг сонговол судалгаанд хадгална. Нэр асуухгүй."
    ],
    "consent": [
      "Tôi đủ 18–65 tuổi và tự nguyện tham gia khảo sát.",
      "만 18–65세이며 자발적으로 설문에 참여합니다.",
      "I am 18–65 years old and voluntarily agree to take part.",
      "我年满18至65岁并自愿参加问卷调查。",
      "Би 18–65 настай бөгөөд сайн дураараа судалгаанд оролцоно."
    ],
    "start": [
      "Bắt đầu",
      "시작하기",
      "Start",
      "开始",
      "Эхлэх"
    ],
    "next": [
      "Tiếp theo",
      "다음",
      "Next",
      "下一步",
      "Дараах"
    ],
    "back": [
      "Quay lại",
      "이전",
      "Back",
      "返回",
      "Буцах"
    ],
    "skip": [
      "Bỏ qua",
      "건너뛰기",
      "Skip",
      "跳过",
      "Алгасах"
    ],
    "required": [
      "Bắt buộc",
      "필수",
      "Required",
      "必答",
      "Заавал"
    ],
    "optional": [
      "Tự nguyện",
      "선택",
      "Optional",
      "选答",
      "Сонголттой"
    ],
    "one": [
      "Vui lòng chọn một thể loại phù hợp nhất.",
      "가장 적합한 항목을 하나만 선택해 주세요.",
      "Please select the one category that best fits.",
      "请选择最符合情况的一项。",
      "Хамгийн тохирох нэг төрлийг сонгоно уу."
    ],
    "error": [
      "Vui lòng nhập/chọn giá trị hợp lệ.",
      "유효한 값을 입력하거나 선택해 주세요.",
      "Enter or select a valid value.",
      "请输入或选择有效值。",
      "Зөв утга оруулах буюу сонгоно уу."
    ],
    "core": [
      "Khảo sát chính",
      "기본 설문",
      "Core survey",
      "核心问卷",
      "Үндсэн асуулга"
    ],
    "emotion": [
      "Music Emotion DNA · Mục đích nghe nhạc",
      "Music Emotion DNA · 음악 청취 목적",
      "Music Emotion DNA · Listening purposes",
      "Music Emotion DNA · 听音乐的目的",
      "Music Emotion DNA · Хөгжим сонсох зорилго"
    ],
    "eintro": [
      "6 câu tự nguyện về tần suất sử dụng âm nhạc trong 7 ngày qua, không đo hiệu quả hay điều trị. Bạn có thể bỏ qua cả phần hoặc từng câu.",
      "지난 7일간 음악을 사용한 목적별 빈도를 묻는 선택 6문항입니다. 효과나 치료를 측정하지 않습니다. 전체 또는 개별 문항을 건너뛸 수 있습니다.",
      "Six optional items about how often you used music over the past 7 days, not effects or treatment. Skip the module or individual items.",
      "6道选答题，了解过去7天为不同目的听音乐的频率，不测量疗效。可跳过整个模块或单题。",
      "Өнгөрсөн 7 хоногт хөгжим ямар зорилгоор хэр олон сонссоныг асуух нэмэлт 6 асуулт. Үр нөлөө, эмчилгээг хэмжихгүй. Хэсгийг эсвэл асуултыг алгасаж болно."
    ],
    "eprompt": [
      "Trong 7 ngày qua, bạn nghe nhạc vì mục đích này thường xuyên đến mức nào?",
      "지난 7일 동안 다음과 같은 목적으로 음악을 얼마나 자주 들었습니까?",
      "Over the past 7 days, how often did you listen to music for this purpose?",
      "过去7天，您为以下目的听音乐的频率如何？",
      "Өнгөрсөн 7 хоногт та дараах зорилгоор хэр олон удаа хөгжим сонссон бэ?"
    ],
    "freq0": [
      "Không bao giờ",
      "전혀 듣지 않음",
      "Never",
      "从不",
      "Огт сонсоогүй"
    ],
    "freq10": [
      "Rất thường xuyên",
      "매우 자주",
      "Very often",
      "非常频繁",
      "Маш олон удаа"
    ],
    "mid": [
      "Thỉnh thoảng (5)",
      "가끔 (5)",
      "Sometimes (5)",
      "有时（5）",
      "Заримдаа (5)"
    ],
    "like0": [
      "Hoàn toàn không thích",
      "전혀 좋아하지 않음",
      "Do not like at all",
      "完全不喜欢",
      "Огт дургүй"
    ],
    "like10": [
      "Rất thích",
      "매우 좋아함",
      "Like very much",
      "非常喜欢",
      "Маш дуртай"
    ],
    "stress0": [
      "Không căng thẳng",
      "스트레스 없음",
      "No stress",
      "无压力",
      "Стрессгүй"
    ],
    "stress10": [
      "Cực kỳ căng thẳng",
      "극심한 스트레스",
      "Extreme stress",
      "极度压力",
      "Маш их стресс"
    ],
    "skipall": [
      "Bỏ qua toàn bộ",
      "전체 건너뛰기",
      "Skip module",
      "跳过整个模块",
      "Хэсгийг алгасах"
    ],
    "review": [
      "Xem lại trước khi hoàn tất",
      "완료 전 확인",
      "Review before finishing",
      "完成前检查",
      "Дуусгахаас өмнө шалгах"
    ],
    "finish": [
      "Xác thực câu trả lời",
      "응답 검증",
      "Validate answers",
      "验证回答",
      "Хариулт шалгах"
    ],
    "details": [
      "Thông tin tùy chọn · chỉ dữ liệu giả",
      "추가 정보 (가상 정보만)",
      "Optional details · fictional only",
      "选填信息（仅虚构）",
      "Нэмэлт мэдээлэл (зөвхөн зохиомол)"
    ],
    "name": [
      "Tên giả (không bắt buộc)",
      "가상 이름 (선택)",
      "Fictional name (optional)",
      "虚构姓名（选填）",
      "Зохиомол нэр (сонголттой)"
    ],
    "feedback": [
      "Góp ý về giao diện (không bắt buộc)",
      "화면 사용 의견 (선택)",
      "Interface feedback (optional)",
      "界面反馈（选填）",
      "Дэлгэцийн санал (сонголттой)"
    ],
    "result": [
      "Dấu vân tay âm nhạc của bạn",
      "나의 음악 청취 DNA",
      "Your Listening DNA",
      "您的音乐聆听 DNA",
      "Таны хөгжим сонсох DNA"
    ],
    "notclinical": [
      "Kết quả từ câu trả lời mẫu của bạn, không phải chẩn đoán, không phải điểm chữa lành hoặc so sánh với người khác.",
      "가상 응답으로 만든 결과이며 진단, 치유 점수 또는 타인과의 비교가 아닙니다.",
      "Based only on your demo answers; not a diagnosis, healing score or comparison with other people.",
      "仅基于您的测试答案；不是诊断、疗愈评分或与他人的比较。",
      "Зөвхөн таны туршилтын хариултад үндэслэнэ. Онош, эдгэрэлтийн оноо, бусадтай харьцуулалт биш."
    ],
    "genre": [
      "Thể loại khi stress",
      "스트레스 시 장르",
      "Genre when stressed",
      "压力时的音乐类型",
      "Стресстэй үеийн төрөл"
    ],
    "stress": [
      "Stress tự đánh giá",
      "체감 스트레스",
      "Perceived stress",
      "自我感知压力",
      "Мэдэрсэн стресс"
    ],
    "minutes": [
      "Phút/ngày",
      "분/일",
      "Minutes/day",
      "分钟/天",
      "Минут/өдөр"
    ],
    "missing": [
      "Chưa trả lời",
      "미응답",
      "Not answered",
      "未回答",
      "Хариулаагүй"
    ],
    "na": [
      "Không áp dụng",
      "해당 없음",
      "Not applicable",
      "不适用",
      "Хамаарахгүй"
    ],
    "answered": [
      "Số chiều đã trả lời",
      "응답한 항목 수",
      "Dimensions answered",
      "已回答维度",
      "Хариулсан хэмжээс"
    ],
    "partial": [
      "Chưa đủ sáu chiều: chỉ hiển thị các câu đã trả lời, không vẽ đa giác radar.",
      "6개 항목을 모두 응답하지 않아 답변한 값만 표시하며 레이더 다각형은 그리지 않습니다.",
      "Fewer than six answers: show answered items only, no radar polygon.",
      "未完成六个维度：只显示已回答项，不绘制雷达多边形。",
      "Зургаан хариулт дутуу: зөвхөн хариулсан утгыг харуулж, радарын олон өнцөгт зурахгүй."
    ],
    "restart": [
      "Xóa và thử lại",
      "지우고 다시 시작",
      "Clear and restart",
      "清除并重试",
      "Арилгаад дахин эхлэх"
    ],
    "edit": [
      "Sửa câu trả lời",
      "응답 수정",
      "Edit answers",
      "修改答案",
      "Хариулт засах"
    ],
    "noaudio": [
      "Không có thí nghiệm nghe nhạc.",
      "음악 청취 실험 없음.",
      "No listening experiment.",
      "无听音乐实验。",
      "Хөгжим сонсох туршилтгүй."
    ],
    "range": [
      "Phạm vi",
      "범위",
      "Range",
      "范围",
      "Хүрээ"
    ],
    "saved": [
      "Đã xác thực. Phản hồi chưa được lưu.",
      "검증 완료. 응답은 아직 저장되지 않았습니다.",
      "Validated. Your response has not been stored.",
      "验证成功。回答尚未保存。",
      "Шалгасан. Хариулт хадгалагдаагүй."
    ],
    "module": [
      "Phần bổ sung",
      "추가 문항",
      "Optional module",
      "附加模块",
      "Нэмэлт хэсэг"
    ],
    "demo": [
      "Chỉ thử nghiệm",
      "테스트 전용",
      "Demo only",
      "仅供测试",
      "Зөвхөн туршилт"
    ],
    "quit": [
      "Thoát / xóa",
      "종료 / 삭제",
      "Exit / clear",
      "退出／清除",
      "Гарах / арилгах"
    ],
    "noMusic": [
      "Không nghe nhạc trong 7 ngày qua (A08). Phần bổ sung không áp dụng.",
      "지난 7일간 음악을 듣지 않음(A08). 추가 문항은 해당되지 않습니다.",
      "No music in the past 7 days (A08). Optional module is not applicable.",
      "过去7天未听音乐（A08），附加模块不适用。",
      "Өнгөрсөн 7 хоногт хөгжим сонсоогүй (A08). Нэмэлт хэсэг хамаарахгүй."
    ],
    "scoreEntry": [
      "Nhập điểm",
      "점수 입력",
      "Enter score",
      "输入分数",
      "Оноо оруулах"
    ],
    "scaleHint": [
      "Kéo thanh trượt rồi thả để chuyển câu. Hoặc nhập điểm và nhấn Tiếp tục / Enter.",
      "슬라이더를 움직인 뒤 놓으면 다음 문항으로 이동합니다. 점수를 입력하고 다음 또는 Enter를 눌러도 됩니다.",
      "Move and release the slider to advance, or enter a score and press Next / Enter.",
      "拖动并松开滑块进入下一题，或输入分数后按下一步／Enter。",
      "Гулсуурыг хөдөлгөөд тавихад дараагийн асуулт руу шилжинэ. Эсвэл оноо оруулаад Дараах / Enter дарна уу."
    ]
  }
};
