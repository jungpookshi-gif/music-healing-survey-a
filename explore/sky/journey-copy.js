import {translations as results} from '../../assets/scripts/i18n/results.js';
import {v2Words} from '../../story/v2-words.js';

export const text = {
  mode: ['이야기 여행', 'Hành trình câu chuyện', 'Story Journey', '故事之旅', 'Өгүүллийн аялал'],
  title: ['우리 안의 우주', 'Vũ trụ trong mỗi chúng ta', 'The Universe Within Us', '我们心中的宇宙', 'Бидний доторх орчлон'],
  subtitle: [
    '하루가 무거워질 때, 우리는 어떤 소리에 귀를 기울일까요?',
    'Khi một ngày trở nên nặng nề, ta lắng nghe điều gì?',
    'When a day feels heavy, what do we choose to listen to?',
    '当日子变得沉重，我们会寻找怎样的声音？',
    'Өдөр хүнд санагдах үед бид ямар чимээ рүү чих тавьдаг вэ?'
  ],
  start: ['여행 시작', 'Bắt đầu hành trình', 'Start journey', '开始旅程', 'Аяллаа эхлэх'],
  pause: ['장면 일시 정지', 'Tạm dừng cảnh', 'Pause scenes', '暂停场景', 'Үзэгдлийг түр зогсоох'],
  resume: ['장면 재개', 'Tiếp tục cảnh', 'Resume scenes', '继续场景', 'Үзэгдлийг үргэлжлүүлэх'],
  skip: ['다음 장', 'Chương tiếp theo', 'Next chapter', '下一章', 'Дараагийн бүлэг'],
  restart: ['처음부터', 'Về đầu hành trình', 'Restart journey', '重新开始', 'Дахин эхлэх'],
  exit: ['자유 탐색', 'Khám phá tự do', 'Free exploration', '自由探索', 'Чөлөөтэй судлах'],
  nav: ['장 선택', 'Chọn chương', 'Choose a chapter', '选择章节', 'Бүлэг сонгох'],
  progress: v2Words.progress,
  artistic: ['예술 보기', 'Góc nhìn nghệ thuật', 'Artistic view', '艺术视图', 'Уран дүрслэл'],
  precision: ['정밀 보기', 'Góc nhìn định lượng', 'Precision view', '精确视图', 'Нарийвчилсан дүрслэл'],
  motion: ['동작 줄이기', 'Giảm chuyển động', 'Reduce motion', '减少动态效果', 'Хөдөлгөөн багасгах'],
  question: ['연구 질문', 'Câu hỏi nghiên cứu', 'Research question', '研究问题', 'Судалгааны асуулт'],
  insight: ['발견', 'Phát hiện', 'Finding', '发现', 'Ажиглалт'],
  limitations: ['해석의 한계', 'Giới hạn diễn giải', 'Limits of interpretation', '解读限制', 'Тайлбарын хязгаар'],
  methods: ['데이터와 읽는 법', 'Dữ liệu và cách đọc', 'Data and how to read it', '数据与读图方法', 'Өгөгдөл ба унших арга'],
  exactValues: ['공개 수치 보기', 'Xem số liệu công bố', 'View released values', '查看公开数值', 'Нийтэлсэн утгыг харах'],
  refresh: ['공개 데이터 새로 고침', 'Làm mới dữ liệu công khai', 'Refresh public data', '刷新公开数据', 'Нийтийн өгөгдөл шинэчлэх'],
  publishedSample: v2Words.groupSample,
  v1Fallback: v2Words.publicV1Live,
  v2Fallback: [
    'V2 조회가 불가능하여 검증된 V1 공개 집계를 표시합니다.',
    'Chưa tải được V2. Trang đang hiển thị dữ liệu công khai V1 đã xác thực.',
    'V2 is unavailable. Showing validated public V1 aggregates.',
    'V2 暂不可用，当前显示已通过验证的 V1 公开汇总。',
    'V2-г татаж чадсангүй. Баталгаажсан V1 нийтийн нэгтгэлийг харуулж байна.'
  ],
  figUnavailable: [
    '이 장면에 필요한 설문 집계가 아직 공개되지 않았습니다.',
    'Dữ liệu tổng hợp cần cho cảnh này chưa được công bố.',
    'The survey aggregate for this scene has yet to be released.',
    '此场景所需的调查汇总尚未公开。',
    'Энэ үзэгдэлд хэрэгтэй судалгааны нэгтгэлийг хараахан нийтлээгүй.'
  ],
  v2Required: [
    'V1은 이 항목을 제공하지 않습니다. 공개 승인된 V2 집계가 필요합니다.',
    'API V1 không có mục này. Biểu đồ cần bản tổng hợp V2 đã được duyệt công bố.',
    'This measure is outside V1. The chart needs an approved public V2 aggregate.',
    'V1 不提供此项。图表需要获准公开的 V2 汇总数据。',
    'V1 энэ үзүүлэлтийг өгөхгүй. Графикт нийтлэх зөвшөөрөлтэй V2 нэгтгэл шаардлагатай.'
  ],
  v2PanelAbsent: [
    'V2에 연결되었지만 이번 공개본에 이 집계가 없습니다.',
    'Đã kết nối V2. Đợt công bố này chưa có tập tổng hợp cho biểu đồ.',
    'V2 is connected. This release has no aggregate for the chart.',
    '已连接 V2。本次发布未包含此图所需的汇总数据。',
    'V2-д холбогдлоо. Энэ удаагийн нийтлэлд графикийн нэгтгэл алга.'
  ],
  chartIndex: ['조회 가능한 장면 {count}/{total}', 'Cảnh có số liệu {count}/{total}', 'Scenes with data {count}/{total}', '有数据的场景 {count}/{total}', 'Өгөгдөлтэй үзэгдэл {count}/{total}'],
  openChartIndex: ['공개 데이터 보기', 'Xem mục có số liệu', 'See scenes with data', '查看有数据的场景', 'Өгөгдөлтэй үзэгдлийг үзэх'],
  chartMissing: ['누락된 데이터', 'Dữ liệu cần có', 'Data required', '所需数据', 'Шаардлагатай өгөгдөл'],
  dataStatus: ['데이터 상태', 'Trạng thái dữ liệu', 'Data status', '数据状态', 'Өгөгдлийн төлөв'],
  retry: ['다시 시도', 'Thử tải lại', 'Try again', '重试', 'Дахин оролдох'],
  readySampleInsight: [
    '이번 공개 집계의 분석 표본은 {value}건입니다.',
    'Bản công bố hiện tại có mẫu phân tích gồm {value} phản hồi.',
    'This release has an analysis sample of {value} responses.',
    '本次公开汇总的分析样本为 {value} 份回答。',
    'Энэ нийтлэлд {value} хариултын түүвэр оржээ.'
  ],
  largestShareInsight: [
    '공개 비율이 가장 높은 항목은 {label}이며, 비율은 {value}입니다.',
    'Mục {label} có tỷ lệ công bố cao nhất, ở mức {value}.',
    'The highest published share is {value} for {label}.',
    '公开占比最高的项目为 {label}，比例为 {value}。',
    'Нийтэлсэн хамгийн өндөр хувь нь {label}-д {value} байна.'
  ],
  highestMeanInsight: [
    '평균 점수가 가장 높은 항목은 {label}이며, 10점 만점에 {value}점입니다.',
    '{label} có điểm trung bình cao nhất, ở mức {value} trên 10.',
    'The highest mean score is {value} out of 10 for {label}.',
    '均值最高的项目为 {label}，得分 {value}，满分 10 分。',
    'Хамгийн өндөр дундаж оноо нь {label}-д 10-аас {value} байна.'
  ],
  largestJointInsight: [
    '세 문항에 모두 유효하게 응답한 표본에서 공개 비율이 가장 높은 조합은 {label}이며, 비율은 {value}입니다.',
    'Trong mẫu trả lời hợp lệ cả ba câu, tổ hợp {label} có tỷ lệ công bố cao nhất, ở mức {value}.',
    'Among valid answers to all three questions, {label} has the highest published share at {value}.',
    '在三题均有效的回答中，{label} 的公开占比最高，为 {value}。',
    'Гурван асуултад бүгдэд нь хүчинтэй хариулсан хүмүүсийн дунд {label} хослолын нийтэлсэн хувь {value} буюу хамгийн өндөр байна.'
  ],
  groupLeadersInsight: [
    '각 집단에서 공개 비율이 가장 높은 항목입니다. {groups}',
    'Các mục có tỷ lệ công bố cao nhất trong từng nhóm. {groups}',
    'Highest published shares within each group. {groups}',
    '各组公开占比最高的项目。{groups}',
    'Бүлэг тус бүрд хамгийн өндөр нийтэлсэн хувьтай үзүүлэлтүүд. {groups}'
  ],
  rhoInsight: [
    '하루 청취 시간과 스트레스 점수의 공개 순위 상관계수는 {value}입니다.',
    'Hệ số tương quan thứ hạng công bố giữa thời lượng nghe mỗi ngày và điểm stress là {value}.',
    'The published rank correlation between daily listening time and stress is {value}.',
    '每日聆听时长与压力评分的公开秩相关系数为 {value}。',
    'Өдөр тутмын сонсох хугацаа ба стрессийн онооны нийтэлсэн эрэмбийн корреляц {value} байна.'
  ],
  roundedZero: [
    '공개 값은 반올림하면 0입니다. 작은 상관은 반올림 과정에서 가려질 수 있습니다.',
    'Hệ số công bố bằng 0 sau khi làm tròn. Việc làm tròn có thể che khuất tương quan nhỏ.',
    'The released coefficient rounds to zero. Rounding may hide a small association.',
    '公开系数取整后为零。较小的关联可能被舍入掩盖。',
    'Нийтэлсэн коэффициентийг тоймлоход тэг байна. Тоймлолт бага хамаарлыг далдалж болно.'
  ],
  roundNote: [
    '비율은 5%p 단위로 반올림되어 합계가 100%와 다를 수 있습니다.',
    'Tỷ lệ được làm tròn theo bước 5 điểm phần trăm nên tổng có thể khác 100%.',
    'Shares are rounded to five percentage points, so totals may differ from 100%.',
    '比例以五个百分点为单位取整，合计可能与 100% 不同。',
    'Хувийг таван нэгжээр тоймлосон тул нийлбэр 100%-аас зөрж болно.'
  ],
  figureContext: [
    '별빛과 카메라 움직임은 장면을 안내합니다. 수치는 차트의 표시와 표에서 읽을 수 있습니다.',
    'Ánh sao và chuyển động camera dẫn qua các cảnh. Đọc số liệu qua ký hiệu trên biểu đồ và bảng.',
    'Starlight and camera motion guide the scenes. Read the values from labeled chart marks and the table.',
    '星光与镜头运动引导场景。请通过图表标注和数据表查看数值。',
    'Оддын гэрэл ба камерын хөдөлгөөн үзэгдлийг чиглүүлнэ. Утгыг графикийн тэмдэглэгээ болон хүснэгтээс уншина.'
  ],
  illustration: [
    '가상의 청취자를 그린 삽화',
    'Minh họa một người nghe hư cấu',
    'Illustration of a fictional listener',
    '虚构听众插画',
    'Зохиомол сонсогчийн дүрслэл'
  ],
  noCausation: v2Words.correlationLimits,
  source: ['출처', 'Nguồn', 'Source', '来源', 'Эх сурвалж'],
  sceneView: ['현재 장면의 시각화', 'Biểu đồ của cảnh hiện tại', 'Visualization for this scene', '当前场景图表', 'Энэ үзэгдлийн график'],
  labels: ['항목', 'Hạng mục', 'Category', '类别', 'Ангилал'],
  shareLabel: ['공개 비율', 'Tỷ lệ công bố', 'Published share', '公开占比', 'Нийтэлсэн хувь'],
  sampleLabel: ['공개 표본', 'Mẫu công bố', 'Published sample', '公开样本', 'Нийтэлсэн түүвэр'],
  scoreLabel: ['평균 점수', 'Điểm trung bình', 'Mean score', '平均分', 'Дундаж оноо'],
  stressLabel: v2Words.stageStress,
  genreLabel: v2Words.stageGenre,
  purposeLabel: v2Words.purposeTitle,
  groupLabel: ['집단', 'Nhóm', 'Group', '组别', 'Бүлэг'],
  axisShare: ['공개 비율(0–100%)', 'Tỷ lệ công bố (0–100%)', 'Published share (0–100%)', '公开占比（0–100%）', 'Нийтэлсэн хувь (0–100%)'],
  axisScore: ['평균 점수(0–10점)', 'Điểm trung bình (0–10)', 'Mean score (0–10)', '平均分（0–10）', 'Дундаж оноо (0–10)'],
  areaLegend: [
    '별 중심의 원 면적이 공개 비율에 비례합니다.',
    'Diện tích hình tròn ở tâm sao tỷ lệ với tỷ lệ công bố.',
    'Circle area represents the published share.',
    '星体中心圆面积与公开占比成正比。',
    'Одны төвийн дугуйн талбай нийтэлсэн хувьтай пропорциональ.'
  ],
  flowLegend: [
    '리본의 폭이 해당 조합의 공개 비율을 나타냅니다.',
    'Bề rộng mỗi dải biểu thị tỷ lệ công bố của tổ hợp tương ứng.',
    'Ribbon width represents each published joint share.',
    '飘带宽度表示相应组合的公开占比。',
    'Туузны өргөн тухайн хослолын нийтэлсэн хувийг илэрхийлнэ.'
  ],
  stale: results.stale,
  loading: results.loading,
  unavailable: results.unavailable,
  insufficient: results.insufficient,
  schemaError: v2Words.schemaError,
  v1Source: v2Words.publicV1Live,
  v2Source: v2Words.live,
  checked: v2Words.checked,
  progressUnit: ['장', 'chương', 'chapter', '章', 'бүлэг'],
  continued: ['계속 읽기', 'Đọc tiếp', 'Continue reading', '继续阅读', 'Үргэлжлүүлэн унших']
};

export const chapters = [
  {id:'prologue', title:['프롤로그', 'Mở đầu', 'Prologue', '序章', 'Удиртгал']},
  {id:'stress', title:['스트레스 궤도', 'Quỹ đạo căng thẳng', 'Stress Orbit', '压力轨道', 'Стрессийн тойрог']},
  {id:'music', title:['음악 우주', 'Vũ trụ âm nhạc', 'Music Universe', '音乐宇宙', 'Хөгжмийн орчлон']},
  {id:'flow', title:v2Words.flowTitle},
  {id:'differences', title:['서로 다른 우주', 'Những vũ trụ khác nhau', 'Human Differences', '不同的宇宙', 'Өөр өөр орчлон']},
  {id:'emotion', title:v2Words.emotionTitle},
  {id:'discovery', title:['발견과 결론', 'Phát hiện và kết luận', 'Discovery', '发现与结论', 'Ажиглалт ба дүгнэлт']}
];

export const scenes = [
  {
    key:'prologue',
    chapter:'prologue',
    title:['누구에게나 이야기가 있다', 'Mỗi người đều có một câu chuyện', 'Everyone has a story', '每个人都有自己的故事', 'Хүн бүр өөрийн түүхтэй'],
    question:v2Words.summaryQ,
    body:[
      '집으로 돌아가는 길에 한 사람이 이어폰을 꺼냅니다. 방금 보낸 하루를 떠올리며 곡을 고르는 몇 초. 이 여행은 그 짧은 순간에서 출발해, 음악과 스트레스에 관한 자기 보고 설문의 공개 응답을 따라갑니다.',
      'Trên đường về nhà, một người lấy tai nghe ra. Vài giây chọn nhạc, nhớ lại ngày vừa qua. Hành trình bắt đầu từ khoảnh khắc đó rồi lần theo những phản hồi tự báo cáo đã công bố về âm nhạc và căng thẳng.',
      'On the way home, a listener takes out their headphones. For a few seconds, they replay the day while choosing a track. We begin there and follow the released responses to a self-report survey on music and stress.',
      '回家路上，一位听众拿出耳机。选歌的几秒里，刚刚过去的一天又浮现出来。旅程从这一刻出发，循着音乐与压力自报调查的公开回答展开。',
      'Гэртээ харих замдаа нэгэн сонсогч чихэвчээ гаргана. Дуугаа сонгох хэдхэн секундэд өнгөрсөн өдрөө эргэн санана. Аялал энэ мөчөөс эхэлж, хөгжим ба стрессийн талаарх өөрийн үнэлгээт асуулгын нийтэлсэн хариултыг дагана.'
    ],
    method:[
      '중앙의 숫자는 공개 배치에 포함된 분석 표본입니다. API는 표본 규모를 5건 단위로 공개합니다.',
      'Số ở giữa là cỡ mẫu của bản công bố. API công bố cỡ mẫu theo từng lô 5 phản hồi.',
      'The central number is the analysis sample in the public release. The API reports it in complete batches of five.',
      '中央数字为本次公开发布的分析样本量。API 每满五份才计入公布规模。',
      'Төвийн тоо нь нийтэлсэн шинжилгээний түүврийн хэмжээ. API түүврийг таваар багцлан мэдээлнэ.'
    ],
    limit:[
      '공개 표본은 설문에 참여한 사람들의 응답을 요약합니다. 전체 인구에 일반화하려면 대표 표본이 필요합니다.',
      'Mẫu công bố tóm tắt câu trả lời của người tham gia. Muốn suy rộng ra toàn dân số cần mẫu đại diện.',
      'The public sample describes people who took the survey. Population estimates would require representative sampling.',
      '公开样本反映参与调查者的回答。要推及整体人群，需要有代表性的抽样。',
      'Нийтэлсэн түүвэр нь асуулгад оролцогчдын хариултыг нэгтгэнэ. Нийт хүн амд дүгнэхэд төлөөлөх түүвэр шаардлагатай.'
    ]
  },
  {
    key:'stress',
    chapter:'stress',
    title:['스트레스의 무게', 'Sức nặng của căng thẳng', 'The weight of stress', '压力的重量', 'Стрессийн ачаалал'],
    question:[
      '지난 7일 동안 보고한 스트레스 점수는 어느 구간에 모였을까요?',
      'Điểm căng thẳng tự báo cáo trong bảy ngày qua tập trung ở khoảng nào?',
      'Where do self-reported stress scores from the past seven days cluster?',
      '过去七天的自报压力评分集中在哪个区间？',
      'Өнгөрсөн долоо хоногт өөрсдийн үнэлсэн стрессийн оноо аль мужид төвлөрөв?'
    ],
    body:[
      '곡을 고르기 전에, 잠시 하루의 무게를 살펴봅니다. 공개된 점수 구간을 나란히 읽으면 참여자들이 어느 정도의 스트레스를 보고했는지 분포로 볼 수 있습니다.',
      'Trước khi chọn nhạc, hãy dừng lại để nhìn sức nặng của một ngày. Đặt các khoảng điểm công bố cạnh nhau cho thấy người tham gia tự mô tả mức căng thẳng ra sao.',
      'Before choosing a track, pause with the weight of the day. The published score bands show the spread of stress people reported.',
      '选歌之前，先停一停，感受这一天的重量。将公开的分数区间放在一起，就能看到参与者报告的压力分布。',
      'Дуугаа сонгохын өмнө тэр өдрийн ачааллыг түр анзааръя. Нийтэлсэн онооны мужууд оролцогчдын мэдээлсэн стресс хэрхэн тархсаныг харуулна.'
    ],
    method:[
      '공개 점수 구간별 비율을 비교합니다. 예술 보기의 고리는 채워진 둘레의 비중, 정밀 보기의 막대는 길이로 비율을 표시합니다.',
      'So sánh tỷ lệ từng khoảng điểm công bố. Góc nhìn nghệ thuật dùng phần chu vi được tô, góc nhìn định lượng dùng chiều dài thanh.',
      'Compare the shares for the published score bands. The artistic view uses the filled fraction of each orbit, and the precision view uses bar length.',
      '比较各公开评分区间的占比。艺术视图使用圆环着色部分占整圈的比例，精确视图使用条形长度。',
      'Нийтэлсэн онооны муж бүрийн хувийг харьцуулна. Уран дүрслэлд цагирагийн будагдсан хэсэг, нарийвчилсан дүрслэлд баганын уртыг ашиглана.'
    ],
    limit:[
      '점수는 지난 7일에 대한 자기 평가입니다. 구간만 공개되므로 구간 내부에서 어느 점수가 가장 많았는지는 확인할 수 없습니다.',
      'Điểm là tự đánh giá trong bảy ngày. Dữ liệu theo khoảng nên chưa thể xác định điểm cụ thể nào phổ biến nhất trong từng khoảng.',
      'Scores are seven-day self-assessments. Grouped data leave the most frequent individual score within a band unknown.',
      '评分来自参与者对过去七天的自评。区间汇总无法确定每一区间内最常见的具体分数。',
      'Оноо нь долоо хоногийн өөрийн үнэлгээ. Мужийн нэгтгэлээр тухайн муж дотор аль оноо хамгийн олон байсныг тогтоох боломжгүй.'
    ]
  },
  {
    key:'genres',
    chapter:'music',
    title:['음악을 찾는 순간', 'Khi chúng ta tìm đến âm nhạc', 'When we turn to music', '当我们转向音乐', 'Бид хөгжим рүү тэмүүлэхэд'],
    question:[
      '스트레스를 느낄 때 참여자가 선택한 장르는 무엇일까요?',
      'Khi căng thẳng, người tham gia chọn thể loại nhạc nào?',
      'Which genres do respondents choose when they feel stressed?',
      '感到压力时，参与者会选什么音乐类型？',
      'Стресстэй үед оролцогчид хөгжмийн ямар төрлийг сонгодог вэ?'
    ],
    body:[
      '어떤 날에는 익숙한 멜로디가 먼저 떠오르고, 다른 날에는 빠른 박자를 고를 수도 있습니다. 별의 크기를 비교하며 설문 응답에 어떤 선택이 담겼는지 살펴봅니다.',
      'Có hôm một giai điệu quen thuộc hiện lên trước tiên. Hôm khác, ta có thể chọn một nhịp nhanh. Hãy so sánh kích thước các ngôi sao để xem những lựa chọn nào xuất hiện trong khảo sát.',
      'A familiar melody may come to mind one day and a fast beat the next. Compare the star sizes to see how the survey choices are distributed.',
      '有时，脑海里先浮现一段熟悉的旋律。有时，又想挑一首节奏快的曲子。比较星体大小，看看问卷里的选择如何分布。',
      'Нэг өдөр танил аялгуу санаанд орж, өөр өдөр хурдан хэмнэл сонгож магадгүй. Оддын хэмжээг харьцуулж, асуулгад ямар сонголтууд байсныг харна.'
    ],
    method:[
      '예술 보기의 별 중심 원 면적과 정밀 보기의 막대 길이는 같은 공개 비율을 표시합니다.',
      'Diện tích lõi sao trong góc nhìn nghệ thuật và chiều dài thanh trong góc nhìn định lượng mã hóa cùng một tỷ lệ công bố.',
      'Star-core area in the artistic view and bar length in the precision view encode the same released shares.',
      '艺术视图的星核面积与精确视图的条形长度表示同一份公开占比。',
      'Уран дүрслэлийн одны төвийн талбай, нарийвчилсан дүрслэлийн баганын урт нь ижил нийтэлсэн хувийг илэрхийлнэ.'
    ],
    limit:[
      '묶음 범주는 API가 공개한 단위로 해석합니다. 장르 선택 비율로는 해당 음악을 들은 뒤 스트레스가 달라졌는지 판단할 수 없습니다.',
      'Đọc các nhóm gộp theo đúng đơn vị API công bố. Tỷ lệ chọn thể loại chưa cho biết mức căng thẳng thay đổi ra sao sau khi nghe.',
      'Read pooled categories as released. Genre choice alone leaves changes in stress after listening unanswered.',
      '合并类别按 API 的公开口径解读。仅凭类型选择占比，无法判断聆听后的压力变化。',
      'Нэгтгэсэн ангиллыг API-ийн нийтэлсэн нэгжээр тайлбарлана. Сонгосон төрлийн хувиар сонссоны дараах стрессийн өөрчлөлтийг тогтоохгүй.'
    ]
  },
  {
    key:'minutes',
    chapter:'music',
    title:v2Words.minutesTitle,
    question:[
      '하루에 음악을 듣는 시간은 어느 구간에 모일까요?',
      'Thời gian nghe nhạc mỗi ngày tập trung ở khoảng nào?',
      'Which daily listening-time bands are most common?',
      '每日听音乐的时长集中在哪些区间？',
      'Өдөрт хөгжим сонсдог хугацаа аль мужид илүү түгээмэл вэ?'
    ],
    body:[
      '통학길에 한 곡을 듣는 날도 있고, 공부하는 동안 음악을 틀어두는 날도 있습니다. 곡에서 시간으로 시선을 옮겨 하루의 청취량을 비교합니다.',
      'Có hôm ta nghe một bài trên đường đến lớp, có hôm bật nhạc suốt lúc học. Từ lựa chọn bài hát, ta chuyển sang lượng thời gian nghe mỗi ngày.',
      'One day it is a single track on the way to class. Another day, music plays through a study session. We turn from track choice to daily listening time.',
      '有时在上学路上听一首歌，有时学习时一直放着音乐。视线从歌单转向一天累计的聆听时长。',
      'Нэг өдөр хичээлдээ явах замдаа ганц дуу сонсоно. Өөр өдөр хичээллэх зуур хөгжим удаан тоглоно. Одоо дууны сонголтоос өдөр тутмын сонсох хугацаа руу шилжье.'
    ],
    method:[
      '각 구간은 하루 청취 시간(분)입니다. 각 비율은 청취 시간 문항의 유효 응답을 기준으로 합니다.',
      'Các khoảng biểu thị số phút nghe mỗi ngày. Tỷ lệ tính trên các phản hồi hợp lệ của câu hỏi về thời lượng nghe.',
      'Bands are daily listening time in minutes. The shares use eligible answers to the listening-time question.',
      '区间的单位为每日聆听分钟数。占比按时长题的有效回答计算。',
      'Мужууд нь өдөрт сонсдог хугацааг минутаар илэрхийлнэ. Хувийг хугацааны асуултын хүчинтэй хариултаас тооцсон.'
    ],
    limit:[
      '청취 시간은 구간별로 묶여 있습니다. 구간 길이는 서로 다를 수 있으므로 비율은 해당 구간 전체의 몫으로 읽습니다.',
      'Thời lượng được gộp thành khoảng có thể rộng hẹp khác nhau. Hãy đọc tỷ lệ cho toàn khoảng tương ứng.',
      'The duration bands can span different lengths. Read each share as the proportion in the entire band.',
      '各时长区间跨度可能不同。占比表示整个区间内的回答比例。',
      'Хугацааны мужууд өөр өөр өргөнтэй байж болно. Хувь нь тухайн бүхэл мужид багтах хариултыг илэрхийлнэ.'
    ]
  },
  {
    key:'purpose',
    chapter:'music',
    title:v2Words.purposeTitle,
    question:v2Words.useQ,
    body:[
      '음악을 틀 때 바라는 것도 달라집니다. 잠들고 싶을 때, 일에 집중할 때, 잠시 기분을 바꾸고 싶을 때. 이제 설문이 기록한 청취 목적을 살펴봅니다.',
      'Ta có thể mở nhạc để dễ ngủ, tập trung, hoặc đơn giản để đổi tâm trạng. Cảnh này hỏi người tham gia nghe nhạc để làm gì.',
      'We might turn on music to fall asleep, focus or shift our mood for a while. Here we look at the reasons respondents gave for listening.',
      '我们可能为了入睡、集中注意力，或者暂时换个心情而打开音乐。这里看看参与者报告了哪些聆听目的。',
      'Унтах, анхаарлаа төвлөрүүлэх, түр сэтгэлээ сэргээхийн тулд хөгжим тавьж болно. Энд оролцогчдын мэдээлсэн сонсох зорилгыг харна.'
    ],
    method:v2Words.distributionMethod,
    limit:[
      '응답자가 말한 청취 목적에는 여러 동기가 겹칠 수 있습니다. 목적을 실제 효과로 해석하려면 별도의 결과 측정이 필요합니다.',
      'Người trả lời có thể có nhiều động cơ cùng lúc. Để đánh giá hiệu quả thực tế, cần đo kết quả riêng.',
      'Several motives can coexist. Measuring whether listening achieves its purpose would require a separate outcome measure.',
      '多个动机可能同时存在。要判断聆听能否达到目的，需要另设结果测量。',
      'Хэд хэдэн зорилго зэрэгцэж болно. Хөгжим сонсох нь зорилгодоо хүргэсэн эсэхийг тусдаа үр дүнгээр хэмжинэ.'
    ]
  },
  {
    key:'flow',
    chapter:'flow',
    title:v2Words.flowTitle,
    question:[
      '한 응답 안에서 스트레스 구간, 장르, 청취 목적은 어떻게 함께 나타날까요?',
      'Trong cùng một phản hồi, mức căng thẳng, thể loại và mục đích nghe kết hợp thế nào?',
      'How do stress bands, genre choices and listening purposes occur together in the same response?',
      '在同一份回答中，压力区间、音乐类型和聆听目的怎样共同出现？',
      'Нэг хариултад стрессийн муж, хөгжмийн төрөл, сонсох зорилго хэрхэн хамт илэрдэг вэ?'
    ],
    body:[
      '이제 한 장씩 보던 설문 문항을 겹쳐 봅니다. 같은 응답에 담긴 세 선택을 연결하면 어떤 조합이 함께 나타나는지 확인할 수 있습니다.',
      'Ta đặt các câu hỏi vừa xem riêng lẻ lên cùng một lớp. Nối ba lựa chọn trong một phản hồi cho thấy những tổ hợp xuất hiện cùng nhau.',
      'Bring the separate survey questions together. Connecting all three answers from the same response reveals which choices travel together.',
      '把刚才分开看的问卷题目放到一起。连接同一份问卷中的三个回答，就能了解哪些选择共同出现。',
      'Тус тусад нь харсан асуултуудаа нэгтгэе. Нэг асуулгын гурван хариултыг холбоход ямар сонголтууд хамт илэрснийг харж болно.'
    ],
    method:v2Words.flowMethod,
    limit:[
      '리본은 함께 보고된 응답 조합입니다. 선택의 시간 순서나 심리적 변화까지 판단하려면 별도의 추적 자료가 필요합니다.',
      'Mỗi dải biểu thị một tổ hợp được báo cáo cùng nhau. Để biết thứ tự lựa chọn hoặc biến đổi cảm xúc, cần dữ liệu theo dõi riêng.',
      'Ribbons represent answers reported together. Establishing sequence or emotional change would require longitudinal data.',
      '飘带表示同一份问卷中共同报告的回答。要了解先后顺序或心理变化，需要另行收集追踪数据。',
      'Тууз нь хамт мэдээлсэн хариултуудыг харуулна. Дараалал болон сэтгэлзүйн өөрчлөлтийг тогтооход дагаж ажигласан өгөгдөл шаардлагатай.'
    ]
  },
  {
    key:'resonance',
    chapter:'differences',
    title:v2Words.resonanceTitle,
    question:v2Words.resonanceQ,
    body:[
      '같은 장르도 누군가에게는 잠들기 전 배경이 되고, 다른 누군가에게는 하루를 정리하는 소리가 될 수 있습니다. 각 공개 장르 집단 안에서 청취 목적이 어떻게 나뉘는지 봅니다.',
      'Cùng một thể loại có thể là nhạc nền trước giờ ngủ với người này, là âm thanh khép lại ngày dài với người kia. Hãy nhìn cách mục đích nghe phân bố trong từng nhóm thể loại đã công bố.',
      'The same genre might be bedtime background for one listener and a way to close the day for another. Compare listening purposes within each released genre group.',
      '同一种音乐，有人把它当作睡前背景，有人用它为一天收尾。比较各公开类型组内部的聆听目的分布。',
      'Нэг төрөл нь зарим хүний хувьд унтахын өмнөх аялгуу, нөгөө хүний хувьд өдрөө үдэх чимээ байж болно. Нийтэлсэн төрөл бүрийн дотор сонсох зорилгыг харьцуулна.'
    ],
    method:v2Words.matrixMethod,
    limit:[
      '묶어서 공개한 장르나 목적의 내부 차이는 확인할 수 없습니다. 행마다 기준 표본이 다르므로 비율은 행 안에서 해석합니다.',
      'Chưa thể thấy khác biệt bên trong các nhóm thể loại hoặc mục đích đã gộp. Mỗi hàng có mẫu cơ sở riêng để tính tỷ lệ.',
      'The release leaves differences within pooled categories unobserved. Each row has its own denominator.',
      '合并后的类型或目的内部差异暂不公开。各行分母不同，应按行解读占比。',
      'Нэгтгэсэн төрөл, зорилгын ангиллын доторх ялгаа харагдахгүй. Мөр болгон өөрийн хуваарьтай.'
    ]
  },
  {
    key:'culture',
    chapter:'differences',
    title:v2Words.cultureTitle,
    question:[
      '공개된 문화적 배경별로 장르 선택은 어떻게 분포할까요?',
      'Lựa chọn thể loại phân bố thế nào theo từng nền văn hóa đã công bố?',
      'How do genre choices vary across released cultural background groups?',
      '不同公开文化背景组的音乐类型选择如何分布？',
      'Нийтэлсэн соёлын орчны бүлгүүдэд хөгжмийн сонголт хэрхэн тархаж байна вэ?'
    ],
    body:[
      '어디에서 자랐는지, 어떤 소리에 익숙해졌는지에 따라 곡이 다르게 들릴 수 있습니다. 이 장면은 공개된 문화적 배경 집단 안에서 응답을 비교합니다.',
      'Nơi lớn lên và những âm thanh ta quen thuộc có thể khiến cùng một bài hát gợi những cảm nhận khác nhau. Cảnh này so sánh lựa chọn trong các nhóm nền văn hóa được công bố.',
      'Where we grew up and the sounds we learned to recognize can shape how a track feels. Here, we compare responses within the published cultural background groups.',
      '成长的地方和熟悉的声音可能改变我们听一首歌的感受。此处比较公开文化背景组内部的回答。',
      'Хаана өсөж, ямар чимээнд дассан нь дууг хэрхэн хүлээж авахад нөлөөлж болно. Энд нийтэлсэн соёлын орчны бүлгүүдийн хариултыг харьцуулна.'
    ],
    method:v2Words.matrixMethod,
    limit:[
      '설문에서 응답자가 밝힌 문화적 배경을 사용합니다. 결과의 범위는 공개 요건을 충족한 해당 설문 집단으로 한정됩니다.',
      'Phân tích dùng nền văn hóa do người tham gia tự khai. Kết quả chỉ áp dụng cho các nhóm trong khảo sát đáp ứng điều kiện công bố.',
      'Cultural background is self-reported. Results describe the survey groups that meet release criteria.',
      '文化背景由参与者自报。结论限于调查中满足公开条件的组别。',
      'Соёлын орчныг оролцогчид өөрсдөө мэдээлсэн. Үр дүн нь нийтлэх шалгуур хангасан асуулгын бүлгүүдээр хязгаарлагдана.'
    ]
  },
  {
    key:'generation',
    chapter:'differences',
    title:v2Words.generationTitle,
    question:v2Words.ageQ,
    body:[
      '같은 하루도 사람마다 다른 시기에 찾아옵니다. 공개된 연령 구간을 같은 척도로 펼쳐 놓고 스트레스 응답의 분포를 비교합니다.',
      'Cùng một ngày có thể được nhìn rất khác ở mỗi giai đoạn của cuộc đời. Ta đặt các nhóm tuổi công bố lên cùng thang đo để so sánh phân bố điểm căng thẳng.',
      'A day can feel different at different points in life. Put the released age bands on the same scale and compare the spread of stress scores.',
      '处于不同人生阶段，一天的感受可能很不一样。把公开年龄组放到同一量表上，比较压力评分分布。',
      'Амьдралын өөр үе шатанд нэг өдөр өөр өөр санагдана. Нийтэлсэн насны бүлгүүдийг ижил хэмжээсээр харьцуулж, стрессийн онооны тархалтыг үзнэ.'
    ],
    method:v2Words.matrixMethod,
    limit:[
      '연령 구간과 표본 크기는 서로 다를 수 있습니다. 비교 결과는 이 시점의 설문 응답을 설명합니다.',
      'Khoảng tuổi và cỡ mẫu có thể khác nhau. So sánh mô tả phản hồi ở thời điểm khảo sát.',
      'Age bands and sample sizes can differ. The comparison describes responses at the time of the survey.',
      '年龄区间宽度和样本量可能不同。比较反映调查当时的回答。',
      'Насны муж болон түүврийн хэмжээ өөр байж болно. Харьцуулалт нь асуулга авсан үеийн хариултыг тайлбарлана.'
    ]
  },
  {
    key:'gender',
    chapter:'differences',
    title:v2Words.genderTitle,
    question:v2Words.genderQ,
    body:[
      '연령 외에도 응답을 살펴볼 수 있는 기준이 있습니다. 이번에는 공개된 성별 집단마다 어느 스트레스 구간의 응답이 많았는지 살펴봅니다.',
      'Ngoài tuổi, ta còn có thể quan sát phản hồi theo những nhóm khác. Ở đây, hãy xem khoảng điểm nào thường gặp trong từng nhóm giới tính được công bố.',
      'Age is one way to group the responses. Here we look at the stress bands reported within each released gender group.',
      '年龄是划分回答的一种方式。这里看看各公开性别组内部报告的压力区间。',
      'Нас бол хариултыг бүлэглэх нэг арга. Энд нийтэлсэн хүйсийн бүлэг тус бүрийн мэдээлсэн стрессийн мужийг харна.'
    ],
    method:v2Words.matrixMethod,
    limit:[
      '비교는 공개된 성별 집단에 한정됩니다. 관찰된 차이의 이유를 밝히려면 생활 여건과 같은 요인을 별도로 분석해야 합니다.',
      'So sánh giới hạn ở các nhóm giới tính đã công bố. Để tìm nguyên nhân khác biệt, cần phân tích thêm các yếu tố như điều kiện sống.',
      'The comparison covers released gender groups. Explaining any differences would require analysis of other variables, such as living conditions.',
      '比较限于公开性别组。要解释差异，还需分析生活条件等其他因素。',
      'Харьцуулалт нийтэлсэн хүйсийн бүлгүүдээр хязгаарлагдана. Ялгааны учрыг тайлахад амьдралын нөхцөл зэрэг бусад хувьсагчийг шинжлэх шаардлагатай.'
    ]
  },
  {
    key:'status',
    chapter:'differences',
    title:v2Words.statusTitle,
    question:v2Words.statusQ,
    body:[
      '어떤 사람의 하루는 수업으로, 다른 사람의 하루는 일로 채워지고, 둘을 병행하는 사람도 있습니다. 설문이 기록한 생활 상황별 스트레스 구간을 비교합니다.',
      'Một ngày có thể kín lịch học, kín lịch làm việc, hoặc có cả hai. Hãy so sánh các khoảng stress theo tình trạng học tập và công việc mà khảo sát ghi nhận.',
      'A day may be filled with classes, work or a combination of both. Compare the stress bands across the study and work circumstances recorded in the survey.',
      '有人一天都在上课，有人忙于工作，也有人两头兼顾。按问卷记录的学习与工作状况比较压力区间。',
      'Нэгний өдөр хичээлээр, нөгөөгийнх ажлаар дүүрэн, зарим нь хоёуланг нь амжуулна. Асуулгад бүртгэсэн сурах ба ажиллах нөхцөлөөр стрессийн мужийг харьцуулна.'
    ],
    method:v2Words.matrixMethod,
    limit:[
      '학업과 일의 분류는 응답자의 자기 보고에 따릅니다. 스트레스 차이의 배경에는 설문 분류 밖의 여건도 있을 수 있습니다.',
      'Nhóm học tập và công việc dựa trên thông tin tự khai. Khác biệt stress có thể đi cùng hoàn cảnh nằm ngoài các nhóm của khảo sát.',
      'Study and work categories are self-reported. Differences may reflect circumstances outside the survey categories.',
      '学习与工作分组来自自报。压力差异可能与问卷分组之外的情况有关。',
      'Сурах ба ажиллах ангиллыг оролцогч өөрөө мэдээлсэн. Стрессийн ялгаа асуулгын ангиллаас гаднах нөхцөлтэй холбоотой байж болно.'
    ]
  },
  {
    key:'emotion',
    chapter:'emotion',
    title:v2Words.emotionTitle,
    question:v2Words.emotionQ,
    body:[
      '이어폰을 빼기 전에, 듣는 동안 무엇을 느꼈는지 돌아봅니다. 이완, 집중, 활력, 감정 해소, 기분, 위로의 평균을 여섯 축에 펼쳐 참여자들의 응답을 살펴봅니다.',
      'Trước khi tháo tai nghe, hãy nghĩ lại cảm giác trong lúc nghe. Sáu trục đặt cạnh nhau điểm trung bình về thư giãn, tập trung, năng lượng, giải tỏa, tâm trạng và sự an ủi.',
      'Before taking off the headphones, consider what listening felt like. Six axes compare mean ratings for relaxation, focus, energy, emotional release, mood and comfort.',
      '摘下耳机之前，回想聆听中的感受。六条轴并列展示放松、专注、活力、情绪释放、心情和慰藉的平均评分。',
      'Чихэвчээ авахын өмнө хөгжим сонсохдоо юу мэдэрснээ эргэцүүлье. Зургаан тэнхлэгээр тайвшрал, төвлөрөл, эрч хүч, сэтгэлээ чөлөөлөх, сэтгэл санаа, тайтгарлын дундаж оноог харьцуулна.'
    ],
    method:v2Words.emotionMethod,
    limit:[
      '여섯 축은 설문 표본의 평균입니다. 각 축의 점수를 따로 읽으면 서로 다른 경험을 비교할 수 있습니다.',
      'Sáu trục là điểm trung bình của mẫu khảo sát. Đọc từng trục riêng để so sánh các loại trải nghiệm.',
      'The six axes describe sample means. Compare the scores on individual axes to see differences between the experiences.',
      '六条轴表示调查样本的均值。比较各轴分数，可以看出不同体验之间的差异。',
      'Зургаан тэнхлэг түүврийн дунджийг харуулна. Туршлагуудыг харьцуулахдаа тэнхлэг бүрийн оноог тусад нь уншина.'
    ]
  },
  {
    key:'correlation',
    chapter:'discovery',
    title:['별빛이 남긴 질문', 'Những câu hỏi còn lại', 'Questions in the starlight', '星光留下的问题', 'Оддын гэрэлд үлдсэн асуулт'],
    question:[
      '하루 청취 시간과 스트레스 점수는 어떤 순위 상관을 보일까요?',
      'Thời lượng nghe mỗi ngày và điểm căng thẳng có tương quan thứ hạng thế nào?',
      'What rank correlation links daily listening time and stress scores?',
      '每日聆听时长与压力评分有怎样的秩相关？',
      'Өдөр тутмын сонсох хугацаа ба стрессийн оноо хооронд ямар эрэмбийн корреляц байна вэ?'
    ],
    body:[
      '집에 도착했습니다. 한 사람의 저녁에서 출발해, 이제 공개된 설문 응답에서 두 변수가 어느 방향으로 함께 움직이는지 살펴봅니다. 음악을 듣는 이유와 듣고 난 뒤의 변화는 서로 다른 질문이라는 점이 이 여행의 다음 출발점입니다.',
      'Người nghe đã về tới nhà. Từ buổi tối của một người, ta đi đến câu hỏi hai biến thay đổi cùng chiều hay ngược chiều trong dữ liệu công bố. Lý do bật nhạc và điều thay đổi sau khi nghe là hai câu hỏi riêng để tiếp tục nghiên cứu.',
      'The listener reaches home. From one evening we have arrived at a question about how two measures vary together in the public survey. Why someone plays music and what changes after listening are two different questions for the next study.',
      '听众到家了。旅程从一个人的傍晚出发，来到公开调查中两个变量如何共同变化的问题。为什么听音乐、听后发生什么变化，是下一次研究可以分别追问的问题。',
      'Сонсогч гэртээ ирлээ. Нэг хүний оройгоос эхэлсэн аялал нийтэлсэн асуулгын хоёр хэмжүүр хэрхэн хамт өөрчлөгддөг тухай асуултад хүрлээ. Хөгжим яагаад тавьдаг, сонссоны дараа юу өөрчлөгддөг нь цаашид тус тус судлах хоёр асуулт юм.'
    ],
    method:[
      '−1에서 +1까지의 축에 공개된 스피어만 순위 상관계수 ρ를 표시합니다. ρ는 두 변수의 순위가 어느 방향으로 함께 움직였는지 요약합니다.',
      'Trục từ −1 đến +1 đánh dấu hệ số tương quan thứ hạng Spearman ρ đã công bố. Hệ số tóm tắt xu hướng đi cùng chiều hay ngược chiều của hai thứ hạng.',
      'The axis from −1 to +1 marks the released Spearman rank correlation ρ. It summarizes the direction of association between the two rankings.',
      '在 −1 到 +1 的轴上标记公开的斯皮尔曼秩相关系数 ρ。它概括两项排序之间的关联方向。',
      '−1-ээс +1 хүртэлх тэнхлэг дээр нийтэлсэн Спирмений эрэмбийн корреляц ρ-г тэмдэглэнэ. Энэ нь хоёр эрэмбийн хамтын чиглэлийг товч илэрхийлнэ.'
    ],
    limit:[
      'API는 반올림한 계수만 제공합니다. 통계적 불확실성을 평가하려면 신뢰구간 등이 필요하며, 인과 효과를 확인하려면 비교 실험이 필요합니다.',
      'API chỉ cung cấp hệ số đã làm tròn. Cần khoảng tin cậy để đánh giá độ bất định và cần thí nghiệm đối chứng để kiểm tra hiệu quả nhân quả.',
      'The API releases a rounded coefficient. A confidence interval would help quantify uncertainty, and a controlled experiment would be needed to test a causal effect.',
      'API 仅发布取整后的系数。评估统计不确定性需要置信区间，检验因果效应需要对照实验。',
      'API тоймлосон коэффициент нийтэлдэг. Тодорхойгүй байдлыг хэмжихэд итгэлцлийн интервал, шалтгаант нөлөөг шалгахад хяналттай туршилт шаардлагатай.'
    ]
  }
];

export const requiredData = {
  purpose: ['청취 목적의 분포', 'Phân bố mục đích nghe nhạc', 'Distribution of listening purposes', '聆听目的分布', 'Сонсох зорилгын тархалт'],
  flow: ['같은 응답의 스트레스 구간 × 장르 × 청취 목적', 'Mức căng thẳng × thể loại × mục đích nghe trong cùng một phản hồi', 'Stress band × genre × listening purpose within the same response', '同一份回答的压力区间 × 类型 × 聆听目的', 'Нэг хариултын стрессийн муж × төрөл × сонсох зорилго'],
  resonance: ['장르별 청취 목적 분포', 'Phân bố mục đích nghe trong từng nhóm thể loại', 'Listening purposes by genre group', '各音乐类型组的聆听目的分布', 'Төрлийн бүлэг тус бүрийн сонсох зорилго'],
  culture: ['문화적 배경별 장르 분포', 'Phân bố thể loại theo nhóm nền văn hóa', 'Genre choices by cultural background', '各文化背景组的类型分布', 'Соёлын орчноор ангилсан төрлийн сонголт'],
  generation: ['연령 구간별 스트레스 분포', 'Phân bố mức căng thẳng theo nhóm tuổi', 'Stress distribution by age band', '各年龄组的压力分布', 'Насны бүлгээр ангилсан стрессийн тархалт'],
  gender: ['성별 집단별 스트레스 분포', 'Phân bố mức căng thẳng theo nhóm giới tính', 'Stress distribution by gender group', '各性别组的压力分布', 'Хүйсийн бүлгээр ангилсан стрессийн тархалт'],
  status: ['학업·업무 상태별 스트레스 분포', 'Phân bố mức căng thẳng theo tình trạng học tập và công việc', 'Stress distribution by study or work status', '各学习或工作状态的压力分布', 'Сурч ажиллаж буй байдлаар ангилсан стрессийн тархалт'],
  emotion: ['감정 문항 6개를 모두 완료한 응답의 항목별 평균', 'Điểm trung bình từng mục từ các phản hồi trả lời đủ sáu câu cảm xúc', 'Six emotion means from responses completing all six items', '答完六项情绪题的回答在各项上的均值', 'Зургаан асуултыг бүгдийг бөглөсөн хариултын үзүүлэлт тус бүрийн дундаж']
};

export const research = {
  title:['외부 연구와 비교하기', 'Đối chiếu với nghiên cứu bên ngoài', 'Compare with external research', '与外部研究对照', 'Гадаад судалгаатай харьцуулах'],
  body:[
    'Adiasto 등(2022)은 실험실에서 급성 스트레스를 유발한 뒤 음악 듣기와 대조 조건을 비교한 무작위 대조 실험 14건(706명)을 종합했습니다. 전체 효과 추정치는 g = 0.15였으며, 95% 신뢰구간은 −0.21~0.52로 0을 포함했습니다(p = 0.374).',
    'Adiasto và cộng sự (2022) tổng hợp 14 thử nghiệm đối chứng ngẫu nhiên với 706 người. Các thử nghiệm gây căng thẳng cấp tính trong phòng thí nghiệm rồi so sánh nghe nhạc với điều kiện đối chứng. Hiệu ứng gộp ước tính g = 0,15, khoảng tin cậy 95% từ −0,21 đến 0,52, bao gồm 0 (p = 0,374).',
    'Adiasto et al. (2022) pooled 14 randomized controlled experiments with 706 participants. The studies compared music listening with a control condition after acute laboratory stress. The pooled estimate was g = 0.15, with a 95% confidence interval from −0.21 to 0.52 that included zero (p = 0.374).',
    'Adiasto 等人（2022）汇总了 14 项随机对照实验，共 706 名参与者。研究在实验室诱发急性压力后，比较聆听音乐与对照条件。合并效应估计为 g = 0.15，95% 置信区间从 −0.21 到 0.52，包含零（p = 0.374）。',
    'Adiasto нар (2022) 706 оролцогчтой 14 санамсаргүй хяналттай туршилтыг нэгтгэсэн. Лабораторид богино хугацааны стресс үүсгэсний дараа хөгжим сонсох болон хяналтын нөхцөлийг харьцуулжээ. Нэгтгэсэн нөлөө g = 0.15, 95%-ийн итгэлцлийн интервал −0.21-ээс 0.52 буюу тэгийг багтаасан (p = 0.374).'
  ],
  limit:[
    '이 연구는 급성 스트레스에서의 회복을 실험으로 측정했습니다. Music Healing DNA 설문은 일상의 청취와 스트레스를 자기 보고로 관찰합니다. 두 결과는 서로 다른 질문에 답합니다.',
    'Các thử nghiệm đo khả năng hồi phục sau căng thẳng cấp tính. Khảo sát Music Healing DNA quan sát việc nghe nhạc và mức căng thẳng trong đời thường qua tự báo cáo. Hai nguồn trả lời hai câu hỏi khác nhau.',
    'The experiments measured recovery from acute stress. Music Healing DNA observes everyday listening and stress through self-reports. Each design answers a different question.',
    '实验测量的是急性压力后的恢复。Music Healing DNA 通过自报调查观察日常听音乐与压力。两种研究设计各自回答不同的问题。',
    'Эдгээр туршилт богино хугацааны стрессээс сэргэх явцыг хэмжсэн. Music Healing DNA асуулга өдөр тутмын хөгжим сонсох байдал ба стрессийг өөрийн тайлагнасан хариултаар ажигладаг. Арга тус бүр өөр асуултад хариулна.'
  ],
  sourceTitle:['Adiasto 등(2022) · PLOS ONE', 'Adiasto và cộng sự (2022) · PLOS ONE', 'Adiasto et al. (2022) · PLOS ONE', 'Adiasto 等（2022）· PLOS ONE', 'Adiasto нар (2022) · PLOS ONE'],
  url:'https://doi.org/10.1371/journal.pone.0270031'
};
