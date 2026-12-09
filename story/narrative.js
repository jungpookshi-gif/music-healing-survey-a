import {releaseStore} from '../assets/scripts/api/public-release.js?v=expanded-v2-20261209';
import {reviewMethodKeys, v2Words, v2Labels} from './v2-words.js?v=expanded-v2-20261209';
import {paintV2} from './v2-art.js';
import {genres,translations} from '../assets/scripts/i18n/results.js';
// The public page never requests raw responses, private APIs or new cross-tabs.
const languages=['ko','vi','en','zh','mn'];
const W={...v2Words,
atlasTitle:["시각화 아틀라스", "Thư viện thiết kế biểu đồ", "Visual Atlas", "视觉图册", "Дүрслэлийн цомог"],
atlasNote:["아래 네 그림은 데이터와 분리된 디자인 예시입니다. 실제 설문 결과가 아닙니다.", "Bốn hình dưới là mẫu thiết kế riêng biệt, không phải kết quả khảo sát.", "These four design specimens are separate from the data. They are not survey results.", "以下四张图为独立设计示例，并非调查结果。", "Доорх дөрвөн зураг нь дизайны жишээ бөгөөд судалгааны үр дүн биш."],
designOnly:["디자인 예시 · 실제 데이터 아님", "MẪU THIẾT KẾ · KHÔNG PHẢI DỮ LIỆU", "DESIGN ONLY · NOT SURVEY DATA", "设计示例 · 非调查数据", "ДИЗАЙНЫ ЖИШЭЭ · БОДИТ ӨГӨГДӨЛ БИШ"],
openChapter:["해당 장 보기", "Mở chương phân tích", "Open chapter", "打开章节", "Бүлгийг нээх"],
liveAtlasTitle:["공개 데이터 시각화", "Biểu đồ dữ liệu công khai", "Released data visualizations", "公开数据图表", "Нийтэлсэн өгөгдлийн дүрслэл"],
runtimeReady:["모듈 정상 실행", "Mô-đun đã chạy", "Module running", "模块已运行", "Модуль ажиллаж байна"],

 title:['우리의 음악, 우리의 이야기','Âm nhạc của chúng ta, câu chuyện của chúng ta','Our music, our story','我们的音乐，我们的故事','Бидний хөгжим, бидний түүх'],
 lead:['음악은 일상에서 어떤 역할을 할까요? 공개된 설문 집계로 질문을 따라가며 발견해 보세요.','Âm nhạc có vai trò gì trong cuộc sống? Đi qua từng câu hỏi và khám phá dữ liệu khảo sát đã được công bố.','What role does music play in daily life? Follow the questions through the released survey aggregates.','音乐在日常生活中扮演什么角色？跟随问题探索已公开的问卷汇总。','Хөгжим өдөр тутам ямар үүрэгтэй вэ? Нийтэлсэн судалгааны дүнгээр асуулт бүрийг судлаарай.'],
 art:['예술 보기','Nghệ thuật','Artistic','艺术视图','Уран сайхны'],precision:['정확한 비교','So sánh chính xác','Precision','精确比较','Нарийвчилсан'],motion:['움직임 줄이기','Giảm chuyển động','Reduce motion','减少动态','Хөдөлгөөн багасгах'],refresh:['새로 고침','Làm mới','Refresh','刷新','Шинэчлэх'],table:['값과 읽는 방법','Số liệu và cách đọc','Values and encoding','数值与读法','Утга ба унших арга'],label:['항목','Nhóm','Group','分组','Бүлэг'],value:['공개 값','Giá trị công khai','Released value','公开数值','Нийтэлсэн утга'],insight:['발견','Phát hiện','Insight','发现','Нээлт'],method:['읽는 방법','Cách đọc','How to read','读法','Унших арга'],pending:['공개 승인된 교차 집계가 없습니다. 아래는 데이터가 아닌 구조 안내입니다.','Chưa có bảng chéo được duyệt công bố. Hình dưới chỉ giải thích cấu trúc, không phải kết quả.','No approved cross-tabulation is available. The diagram explains the structure, not results.','尚无获准公开的交叉统计。下图仅说明结构，不代表结果。','Нийтлэх зөвшөөрөлтэй хөндлөн хүснэгт алга. Зураг нь зөвхөн бүтцийг тайлбарлана.'],
 noData:['공개 값 없음','Chưa có giá trị công khai','No released values','无公开数值','Нийтэлсэн утга алга'],local:['입력값은 이 페이지의 메모리에만 남으며 전송·저장되지 않습니다. 설문 응답에 포함되지 않습니다.','Lựa chọn chỉ tồn tại trong bộ nhớ trang này, không gửi hay lưu và không được tính vào khảo sát.','Your choices stay in this page’s memory, are not sent or stored, and do not enter the survey.','选择仅保留在此页内存中，不发送、不保存，也不计入调查。','Таны сонголт зөвхөн энэ хуудсын санах ойд үлдэж, илгээгдэхгүй, хадгалагдахгүй, судалгаанд орохгүй.'],
 yourTime:['나의 청취 시간 (분/일)','Thời lượng của bạn (phút/ngày)','Your listening time (min/day)','你的每日聆听时长（分钟）','Таны сонсох хугацаа (мин/өдөр)'],yourStress:['나의 스트레스 (0–10)','Điểm stress của bạn (0–10)','Your stress (0–10)','你的压力（0–10）','Таны стресс (0–10)'],choose:['선택해 보세요','Hãy chọn','Make a choice','请选择','Сонгоно уу'],you:['나의 선택','Lựa chọn của bạn','Your choice','你的选择','Таны сонголт'],notClinical:['임상 진단이나 치료 효과가 아닙니다.','Không phải chẩn đoán hay hiệu quả điều trị.','Not a diagnosis or treatment effect.','并非诊断或治疗效果。','Онош эсвэл эмчилгээний үр дүн биш.'],
 rounding:['공개 비율은 반올림 값입니다. 정확한 인원으로 역산하거나 합을 100%로 조정하지 않습니다.','Tỷ lệ công khai đã làm tròn. Không suy ngược số người hoặc chuẩn hóa tổng thành 100%.','Released shares are rounded. We do not infer exact counts or normalize the sum to 100%.','公开比例已取整，不反推人数，也不将总和强制调整为100%。','Нийтэлсэн хувийг тоймлосон. Яг хүний тоог буцаан тооцохгүй, нийлбэрийг 100% болгохгүй.'],
 limits:['자기 보고 자료이며 대표 표본이나 전후 실험이 아닙니다. 연령·문화·감정의 세부 자료는 공개하지 않습니다.','Đây là khảo sát tự báo cáo, không phải mẫu đại diện hay thí nghiệm trước–sau. Chi tiết tuổi, văn hóa và cảm xúc chưa được công bố.','This is self-reported survey data, not a representative sample or before–after experiment. Detailed age, culture and emotion data are not released.','这是自报问卷，并非代表性样本或前后实验。年龄、文化和情绪细节未公开。','Энэ бол өөрийн үнэлгээний судалгаа, төлөөлөх түүвэр эсвэл өмнө-дараах туршилт биш. Нас, соёл, сэтгэл хөдлөлийн дэлгэрэнгүйг нийтлээгүй.'],
 explore:['음악 우주 탐색','Khám phá vũ trụ âm nhạc','Explore the music universe','探索音乐宇宙','Хөгжмийн ертөнцийг судлах'],
 biggest:['공개된 비율 중 가장 큰 값: ','Tỷ lệ công khai lớn nhất: ','Largest released share: ','最大公开比例：','Хамгийн их нийтэлсэн хувь: '],tie:['반올림 후 공동 최대값입니다.','Đồng hạng sau khi làm tròn.','Tied after rounding.','取整后并列最大。','Тоймлосны дараа тэнцүү.'],
 pooledNote:['통합 항목은 여러 장르를 포함합니다.','Nhóm gộp gồm nhiều thể loại.','Pooled categories contain multiple genres.','合并组包含多种类型。','Нэгтгэсэн бүлэг хэд хэдэн төрлийг агуулна.'],
 corrNeg:['공개된 순위 상관은 음의 방향입니다.','Tương quan thứ hạng công khai có chiều âm.','The released rank correlation is negative.','公开秩相关为负向。','Нийтэлсэн эрэмбийн корреляц сөрөг чиглэлтэй.'],corrPos:['공개된 순위 상관은 양의 방향입니다.','Tương quan thứ hạng công khai có chiều dương.','The released rank correlation is positive.','公开秩相关为正向。','Нийтэлсэн эрэмбийн корреляц эерэг чиглэлтэй.'],corrZero:['반올림된 값은 0입니다.','Giá trị làm tròn bằng 0.','The rounded value is zero.','取整值为零。','Тоймлосон утга тэг.'],
 age:['연령 그룹','Nhóm tuổi','Age groups','年龄组','Насны бүлэг'],culture:['문화적 배경','Nền văn hóa','Cultural background','文化背景','Соёлын орчин'],purpose:['청취 목적','Mục đích nghe','Listening purpose','聆听目的','Сонсох зорилго'],emotion:['감정','Cảm xúc','Emotion','情绪','Сэтгэл хөдлөл'],awaiting:['공개 집계 대기','Chờ dữ liệu được duyệt','Awaiting released data','等待公开统计','Нийтлэх дүнг хүлээж байна'],
 personalNote:['두 고리의 호 길이는 직접 입력한 시간과 스트레스의 비율입니다. 성격 검사가 아닙니다.','Độ dài cung trên hai vòng thể hiện tỷ lệ thời lượng và stress bạn tự nhập. Không phải trắc nghiệm tính cách.','The two arcs encode your entered time and stress relative to their scales. Not a personality test.','两条圆弧表示你输入的时间与压力相对各自量程的比例，并非性格测试。','Хоёр нум нь таны оруулсан хугацаа ба стрессийн хэмжээсийн хувийг дүрсэлнэ. Зан чанарын тест биш.'],
 yourBand:['공개된 시간 구간에서 나의 선택','Lựa chọn của bạn trong nhóm thời lượng công khai','Your choice in a released listening band','你的选择所在公开时长组','Нийтэлсэн хугацааны бүлэг дэх таны сонголт'],
 ref:['참고: The Pudding의 참여형 이야기와 The Rhythm of Food의 원형 표현에서 영감을 받았습니다.','Tham khảo: cách kể chuyện tương tác của The Pudding và cách biểu diễn tròn của The Rhythm of Food.','Inspired by The Pudding’s participatory stories and the radial design of The Rhythm of Food.','参考 The Pudding 的参与式故事与 The Rhythm of Food 的径向设计。','The Pudding-ийн оролцоот өгүүлэмж ба The Rhythm of Food-ийн дугуй дүрслэлээс санаа авав.']};
const originalChapters=[
 ['minutes','Rhythm of Listening',['하루에 얼마나 오래 음악을 듣나요?','Mỗi ngày bạn nghe nhạc bao lâu?','How long do you listen each day?','你每天听音乐多久？','Та өдөрт хэр удаан хөгжим сонсдог вэ?'],['먼저 자신의 청취 시간을 선택하고 공개 분포에서 위치를 확인하세요.','Bắt đầu bằng cách chọn thời lượng của mình rồi tìm nhóm tương ứng trong phân bố công khai.','Start with your own listening time and find the corresponding released band.','先选择自己的聆听时长，再查看所在公开区间。','Өөрийн сонсох хугацааг сонгоод нийтэлсэн бүлгээ олоорой.'],['각 부채꼴의 각도는 시간 그룹, 호의 반지름은 공개 비율입니다. 시간 순환을 뜻하지 않습니다.','Mỗi hướng là một khoảng thời lượng; bán kính cung biểu thị tỷ lệ. Không phải chu kỳ thời gian.','Angles identify duration bands; arc radii encode released shares, not time cycles.','方向区分时长组，弧的半径表示比例，并非时间周期。','Өнцөг нь хугацааны бүлэг, нумын радиус нь хувийг илтгэнэ. Цагийн мөчлөг биш.']],
 ['stress','Stress Orbit',['우리의 스트레스는 어디에 모일까요?','Mức độ căng thẳng tập trung ở đâu?','Where do stress scores cluster?','压力评分集中在哪里？','Стрессийн оноо хаана төвлөрдөг вэ?'],['지난 7일의 자기 보고 스트레스 분포를 살펴봅니다.','Quan sát phân bố stress tự báo cáo trong bảy ngày qua.','Explore self-reported stress over the past seven days.','观察过去七天的自报压力分布。','Сүүлийн долоо хоногийн өөрийн үнэлсэн стрессийн тархалтыг харна.'],['고리마다 하나의 점수 구간입니다. 색과 반지름은 구간을 구분하고, 채워진 호의 비율은 공개 비율입니다.','Mỗi quỹ đạo là một khoảng điểm. Màu và bán kính phân biệt nhóm; phần cung được tô biểu thị tỷ lệ.','Each orbit is a score band. Color and radius identify bands; the filled fraction of each ring encodes the share.','每条轨道代表一个评分区间；颜色和半径区分组别，填充弧比例表示占比。','Тойрог бүр нэг онооны бүлэг; өнгө ба радиус бүлгийг ялгаж, дүүрсэн нум хувь хэмжээг илтгэнэ.']],
 ['genres','Genre Constellation',['스트레스를 받을 때 어떤 음악을 찾나요?','Khi căng thẳng, chúng ta tìm đến âm nhạc nào?','What music do we turn to when stressed?','压力下我们会选择什么音乐？','Стресстэй үед бид ямар хөгжим сонгодог вэ?'],['선택한 장르의 공개 비율을 별자리로 비교합니다.','So sánh tỷ lệ lựa chọn thể loại qua chòm sao âm nhạc.','Compare released genre shares in a musical constellation.','在音乐星座中比较已公开的类型选择比例。','Хөгжмийн оддын зургаар нийтэлсэн төрлийн хувийг харьцуулна.'],['별의 중심 원 면적은 공개 비율에 비례합니다. 위치와 연결선은 배치 구조일 뿐 상관이 아닙니다.','Diện tích lõi sao tỷ lệ với tỷ lệ công khai. Vị trí và đường nối chỉ là cấu trúc bố trí, không phải tương quan.','Star-core area is proportional to the released share. Positions and links are layout, not correlations.','星核面积与公开比例成正比；位置及连线仅为布局，不代表相关性。','Одны төвийн талбай нь хувьтай пропорциональ. Байрлал ба шугам нь зохиомж, корреляц биш.']],
 ['correlation','Resonance',['오래 들을수록 스트레스가 낮을까요?','Nghe lâu hơn có đi cùng stress thấp hơn?','Is longer listening associated with lower stress?','听得更久是否伴随更低压力？','Удаан сонсох нь бага стресстэй холбоотой юу?'],['두 분포만으로 개인 간 관계를 추정할 수 없습니다. 공개된 순위 상관을 확인합니다.','Hai phân bố riêng không cho biết mối liên hệ từng người. Hãy xem tương quan thứ hạng đã công bố.','Two separate distributions cannot establish individual association. Examine the released rank correlation.','两个单独分布不能说明个体关系，请查看公开秩相关。','Хоёр тусдаа тархалт хувь хүний холбоог тогтоохгүй. Нийтэлсэн эрэмбийн корреляцыг харна.'],['−1에서 +1까지의 축에 공개된 ρ를 표시합니다. 공개 API에는 신뢰구간이 없습니다.','Trục −1 đến +1 đánh dấu ρ công khai. API không có khoảng tin cậy.','The axis from −1 to +1 marks released ρ. The API has no confidence interval.','−1至+1的轴标记公开ρ，API没有置信区间。','−1-ээс +1 хүртэлх тэнхлэг нийтэлсэн ρ-г тэмдэглэнэ. API итгэлцлийн интервалгүй.']],
 ['generation','Generation Waves',['연령별 청취 습관은 다를까요?','Các nhóm tuổi có thói quen nghe khác nhau không?','Do age groups listen differently?','不同年龄组的聆听习惯有差异吗？','Насны бүлгүүд өөрөөр сонсдог уу?'],['연령별 분포를 비교하려면 공개 승인된 연령별 집계가 필요합니다.','Cần phân bố theo nhóm tuổi đã được duyệt trước khi so sánh.','Age-group distributions require approved age-specific aggregates.','比较年龄组需要获准公开的分组汇总。','Насны бүлгийг харьцуулахад зөвшөөрөлтэй бүлгийн дүн хэрэгтэй.'],['같은 축과 척도에서 분포를 비교하도록 설계합니다. 현재 파형 데이터는 그리지 않습니다.','Thiết kế các lớp sóng dùng chung trục và thang đo; hiện chưa vẽ phân bố.','Wave panels will share axes and scales; no distributions are drawn yet.','波形面板将共用坐标轴和量程；暂不绘制分布。','Долгионы хэсгүүд ижил тэнхлэгтэй байна. Одоогоор тархалт зурахгүй.']],
 ['fingerprint','Music Fingerprint',['나의 음악 지문은 어떤 모습일까요?','Dấu vân tay âm nhạc của bạn trông như thế nào?','What does your listening fingerprint look like?','你的聆听指纹是什么样子？','Таны сонсох хээ ямар харагдах вэ?'],['나만의 시간과 점수를 입력하면 두 개의 고리가 변합니다. 다른 참가자의 개인정보는 사용하지 않습니다.','Nhập thời lượng và stress để tạo hai vòng riêng của bạn. Không sử dụng hồ sơ của người tham gia khác.','Enter your own time and stress to shape two rings. No other participant’s profile is used.','输入自己的时长与压力生成两个圆环，不使用其他参与者的个人资料。','Өөрийн хугацаа, стрессийг оруулаад хоёр цагираг үүсгэ. Бусдын хувийн мэдээлэл ашиглахгүй.'],W.personalNote],
 ['flow','Emotional Flow',['스트레스와 음악 선택은 어떻게 연결될까요?','Stress, thể loại và mục đích nghe liên hệ ra sao?','How are stress, genres and listening purposes linked?','压力、音乐类型和聆听目的如何关联？','Стресс, төрөл ба сонсох зорилго хэрхэн холбоотой вэ?'],['응답의 공동 발생을 비교하려면 세부 교차 집계가 필요합니다.','Cần bảng chéo để đo sự đồng xuất hiện, không thể suy ra từ các tỷ lệ riêng lẻ.','Co-occurrence requires joint aggregates; it cannot be derived from marginal shares.','共同出现需要联合汇总，无法从边际比例推断。','Хамт тохиолдохыг хэмжихэд хамтарсан дүн хэрэгтэй.'],['승인된 연결만 두께로 표시합니다. 현재 연결선을 그리지 않습니다.','Chỉ vẽ độ dày cho liên kết được duyệt. Hiện không vẽ đường nối.','Only approved connections can receive widths. No links are drawn now.','只对获准连接编码宽度，目前不绘制连线。','Зөвшөөрөлтэй холбоог өргөнөөр дүрсэлнэ. Одоогоор шугам зурахгүй.']],
 ['culture','Cultural Resonance',['문화적 배경과 음악 선택은 연결될까요?','Nền văn hóa có liên hệ với lựa chọn âm nhạc không?','Is cultural background related to genre choice?','文化背景是否与音乐选择相关？','Соёлын орчин хөгжмийн сонголттой холбоотой юу?'],['문화적 배경은 국적과 같지 않습니다. 공개된 문화권별 장르 집계가 필요합니다.','Nền văn hóa không đồng nghĩa với quốc tịch. Cần bảng chéo văn hóa và thể loại được duyệt.','Cultural background is not nationality. Approved culture-by-genre aggregates are required.','文化背景不等于国籍，需要获准公开的文化与类型交叉统计。','Соёлын орчин нь иргэншил биш. Зөвшөөрөлтэй соёл-төрлийн хүснэгт хэрэгтэй.'],['검증된 연결의 두께만 공동 응답 수를 나타냅니다. 현재 구조만 설명합니다.','Độ dày đường nối chỉ mã hóa số phản hồi chung đã được xác minh. Hiện chỉ giải thích cấu trúc.','Widths would encode verified shared responses. Only the structure is shown now.','线宽将表示经核实的共同回答数，目前仅说明结构。','Шугамын өргөн баталгаажсан хамтарсан хариултыг илтгэнэ. Одоогоор бүтцийг тайлбарлана.']]
];
const chapter=(key,title,question,method)=>[key,W[title],W[question],W[method],W[method]];
const existing=key=>originalChapters.find(value=>value[0]===key);
const ages=existing('generation');
const chapters = [
 chapter('overview','overviewTitle','summaryQ','summaryBody'),
 chapter('ageOverview','ageOverviewTitle','ageOverviewQ','distributionMethod'),
 chapter('genderOverview','genderOverviewTitle','genderOverviewQ','distributionMethod'),
 chapter('cultureOverview','cultureOverviewTitle','cultureOverviewQ','distributionMethod'),
 chapter('statusOverview','statusOverviewTitle','statusOverviewQ','distributionMethod'),
 existing('stress'), existing('minutes'), existing('genres'),
 chapter('purpose','purposeTitle','useQ','distributionMethod'),
 existing('flow'), chapter('resonance','resonanceTitle','resonanceQ','matrixMethod'),
 existing('culture'), [ages[0],ages[1],W.ageQ,W.matrixMethod,W.matrixMethod],
 chapter('emotion','emotionTitle','emotionQ','emotionMethod'),
 chapter('gender','genderTitle','genderQ','matrixMethod'),
 chapter('status','statusTitle','statusQ','matrixMethod'),
 chapter('frequency','frequencyTitle','frequencyQ','distributionMethod'),
 chapter('frequencyStress','frequencyStressTitle','frequencyStressQ','matrixMethod'),
 chapter('durationStress','durationStressTitle','durationStressQ','matrixMethod'),
 existing('correlation'), existing('fingerprint')
];
const $=id=>document.getElementById(id);const L=()=>Math.max(0,languages.indexOf(document.documentElement.lang));const tr=a=>a[L()];const t=k=>tr(W[k]);const tx=k=>tr(translations[k]);const fmt=(x,d=0)=>new Intl.NumberFormat(languages[L()],{maximumFractionDigits:d}).format(x);const share=p=>p===0?'< 5%':'≈ '+fmt(p)+'%';
const color=['#8da6f5','#63d1c0','#e5c36e','#b69af4','#ee9dbf','#e99b79','#8ed5f3','#a4b9df'];const genreColor={classical_piano:'#48afff',ballad:'#ff58b0',hiphop_rnb:'#ffb93f',pooled:'#37dfc6',lofi_ambient:'#ad75ff'};
let dataState=releaseStore.state;
let motionOverride=null,scrollFrame=0,active=0,precision=false,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,minutes=null,stress=null,observer;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const ns='http://www.w3.org/2000/svg';const S=(tag,attrs={},text)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n};const add=(p,tag,a,text)=>{const n=S(tag,a,text);p.append(n);return n};const text=(p,x,y,s,attrs={})=>add(p,'text',{x,y,fill:'#dce6f8','font-size':12,'text-anchor':'middle',...attrs},s);
const polar=(r,a)=>[260+r*Math.cos(a),222+r*Math.sin(a)];const arc=(r,a,b)=>{const p=polar(r,a),q=polar(r,b);return `M${p[0]} ${p[1]} A${r} ${r} 0 ${b-a>Math.PI?1:0} 1 ${q[0]} ${q[1]}`};
const v2PanelKeys={genres:'genre',flow:'emotionalFlow'};
const customCharts=new Set(['purpose','flow','resonance','culture','generation','emotion','gender','status','frequency','frequencyStress','durationStress','ageOverview','genderOverview','cultureOverview','statusOverview']);
const chapterTitle=chapter=>W[chapter[0]+'Title']?t(chapter[0]+'Title'):tr(chapter[1]);
const groupName=key=>tr(v2Labels[key] || genres[key] || [String(key),String(key),String(key),String(key),String(key)]);
const purposeName=key=>groupName(key==='pooled'?'pooledPurposes':key==='none'?'noListening':key);
function purposeRank(panel) {
 return {...panel,rows:[...panel.rows].sort((a,b)=>b.percent-a.percent)};
}
const records=()=>dataState.data?.release;
const usesV2=()=>dataState.data?.version===2;
const isReview=()=>dataState.data?.review===true;
const isExpanded=()=>Boolean(records()?.expandedAt);
const noReleaseMessage=()=>dataState.error==='schema'?t('schemaError'):tx(dataState.error?'unavailable':'loading');
const panelFor=key=>records()?.panels?.[v2PanelKeys[key]||key];
const sourceLabel=()=>t(isReview()?'ownerReview':isExpanded()?'expandedV2Live':dataState.data?.baselineV2?'baselineV2Live':usesV2()?'live':'publicV1Live');
const sampleLabel=()=>t(isReview()?'reviewSampleShort':'groupSample');
const flowShare=value=>isReview()&&value===0?'0%':share(value);
const missingChart=key=>isReview() ? t(key==='emotion'?'emotionSampleRequired':'reviewWithheld') :
 t(usesV2()?'withheld':'publicV1Withheld');
const baselineSummary=()=>records()?.baseline??(!usesV2()?records():null);
const coefficient=()=>baselineSummary()?baselineSummary().correlation:panelFor('correlation')?.rho??null;
function rows(key){
 if(!baselineSummary()&&usesV2()){
  const panel=key==='stress' ? panelFor('stressBands') ?? panelFor('stress') : panelFor(key);
  return (panel?.rows||[]).map((row,i)=>{
   const [first,last=first]=String(row.label).split('–').map(Number);
   const label=key==='genres'?groupName(row.label):key==='minutes'&&last===1440?'≥ '+fmt(first):groupName(row.label);
   const shade=key==='stress'?spectrum[Math.max(0,first-1)]:key==='genres'?genreColor[row.label]:null;
   return {label:key==='genres'?label:label+' '+tx(key==='minutes'?'min':'point'),percent:row.percent,
     color:shade||color[i%color.length],key:row.label,from:first,to:last};
  });
 }
 const baseline=baselineSummary();
 if(!baseline?.ready)return [];
 return (baseline[key]||[]).map((v,i)=>({
  label:key==='genres'?tr(genres[v.key]):(v.from===v.to?fmt(v.from):key==='minutes'&&v.to===1440?'≥ '+fmt(v.from):fmt(v.from)+'–'+fmt(v.to))+' '+tx(key==='minutes'?'min':'point'),
  percent:v.percent,color:key==='stress'?spectrum[i]:key==='genres'?(genreColor[v.key]||color[i%color.length]):color[i%color.length],
  key:v.key,from:v.from,to:v.to
 }));
}
function insight(key){
 if(key==='fingerprint')return t('local');
 if(!records())return noReleaseMessage();
 if(!records().ready)return tx('insufficient');
 if(key==='overview')return sampleLabel()+' · '+fmt(records().sample);
 if(key==='correlation'){
  const r=coefficient();
  return r===null?(usesV2()?t('withheld'):tx('insufficient')):
   (r<0?t('corrNeg'):r>0?t('corrPos'):t('corrZero'))+' ρ ≈ '+fmt(r,usesV2()?2:1)+'. '+(usesV2()?t('correlationLimits'):tx('assocNote'));
 }
 const panel=panelFor(key);
 if(customCharts.has(key)){
  if(!panel)return missingChart(key);
  if(key==='emotion'){
   const highest=Math.max(...panel.rows.map(row=>row.mean));
   const names=panel.rows.filter(row=>row.mean===highest).map(row=>groupName(row.label));
   return names.join(' / ')+' · '+fmt(highest,1)+' / 10';
  }
  if(panel.rows[0]?.values){
   const groups=panel.rows.map(row=>{
    const largest=Math.max(...row.values.map(value=>value.percent));
    const names=row.values.filter(value=>largest>0&&value.percent===largest).map(value=>groupName(value.label));
    return groupName(row.label)+' · '+(names.length?names.join(' / ')+' '+share(largest):t('noData'));
   });
   return groups.join(' / ')+'. '+t('matrixMethod');
  }
 }
 const ranked=panel?.rows
  ?.map(row=>({label:row.label===undefined?[row.stress,row.genre,row.purpose].map(groupName).join(' · '):(key==='purpose'?purposeName:groupName)(row.label),percent:row.percent}));
 const data=customCharts.has(key)?ranked||[]:rows(key);
 if(!data.length)return usesV2()?t('withheld'):tx('insufficient');
 const highest=Math.max(...data.map(row=>row.percent));
 if(highest===0)return t('rounding');
 const top=data.filter(row=>row.percent===highest);
 return t('biggest')+top.map(row=>row.label).join(' / ')+' · '+share(highest)+'. '
  +(top.length>1?t('tie')+' ':'')+(key==='genres'&&data.some(row=>row.key==='pooled')?t('pooledNote'):'');
}
function rings(svg){for(const r of [48,96,144,192])add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:'#324561','stroke-dasharray':'3 6','stroke-width':.8});}
function stars(svg){for(let i=0;i<95;i++)add(svg,'circle',{cx:(i*137.51+21)%520,cy:(i*83.91+10)%440,r:i%17===0?1.1:.55,fill:'#ccdfff',opacity:.14+(i%5)*.04,class:'twinkle'});}
function label(svg,x,y,s){text(svg,x,y,s,{'font-size':11,fill:'#aabbd6'});}
function baseSvg(title){const svg=S('svg',{viewBox:'0 0 520 450',role:'img','aria-label':title});add(svg,'title',{},title);stars(svg);return svg;}
function ringArc(svg,r,p,c,width=10){if(p<=0)return;if(p>=100)add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-width':width});else add(svg,'path',{d:arc(r,-Math.PI/2,-Math.PI/2+2*Math.PI*p/100),fill:'none',stroke:c,'stroke-width':width});}

const spectrum=['#ff952e','#ef47d3','#36dfff','#8d79ff','#76ed9f','#ff587e','#fbe477','#4da9ff','#dc8dff','#64e9ce','#ffb5a2','#b3d7ff','#a5b4c7'];
const artWords={
 overall:['전체 공개 분포','Phân bố công khai toàn mẫu','Overall released distribution','整体公开分布','Нийтэлсэн нийт тархалт'],
 genreOnly:['장르 선택 분포만 표시','Chỉ phân bố lựa chọn thể loại','Genre composition only','仅展示类型构成','Зөвхөн төрлийн бүтэц'],
 noLinks:['교차 연결 미공개','Liên kết chéo chưa công bố','Cross-links not released','交叉连接未公开','Хөндлөн холбоо нийтлээгүй'],
 particles:['빛 입자는 장식입니다. 호 길이만 비율을 표시합니다.','Hạt sáng chỉ trang trí; độ dài cung mã hóa tỷ lệ.','Particles are decorative; only arc length encodes share.','光粒仅为装饰；仅弧长编码比例。','Гэрлийн цэгүүд чимэглэл; нумын урт хувийг илэрхийлнэ.'],
 wave:['전체 청취시간 구간별 봉우리 높이는 비율이며 곡선은 장식입니다. 연령별 밀도 추정이 아닙니다.','Đỉnh mỗi sóng là tỷ lệ công khai của khoảng thời lượng; nét cong chỉ là hình thức nghệ thuật, không phải mật độ hay phân bố theo tuổi.','Peak height encodes each released duration-band share; the curve is decorative, not density or age distribution.','峰高为总体时长区间比例，曲线仅为装饰，并非密度或年龄分布。','Оргилын өндөр нь хугацааны бүлгийн хувь; муруй нь чимэглэл, насны тархалт биш.'],
 flow:['리본 폭은 공개 장르 비율입니다. 합산 구조만 표시하며 스트레스·목적 간 연결은 없습니다.','Độ dày dải bằng tỷ lệ thể loại đã công bố. Chỉ biểu diễn cơ cấu, không nối stress với mục đích nghe.','Ribbon width encodes released genre share; aggregation only, no stress–purpose links.','带宽表示公开类型比例，仅为构成，不连接压力与目的。','Туузны өргөн төрлийн хувийг илэрхийлнэ; зөвхөн бүтэц, стресс-зорилгын холбоо биш.'],
 chord:['색 띠는 공개 장르 비율을 표시합니다. 문화권별 연결은 공개되지 않았습니다.','Dải màu biểu thị tỷ lệ thể loại công khai. Chưa có liên kết theo nền văn hóa.','Colored ribbons encode released genre shares. Cultural links are not released.','彩带编码公开类型比例，文化连接尚未公开。','Өнгөт тууз төрлийн хувийг илэрхийлнэ. Соёлын холбоо нийтлээгүй.'],
 unknown:['5% 미만은 정확한 호나 폭을 표시하지 않습니다.','Nhóm < 5% chỉ có nhãn, không vẽ độ dài hoặc độ dày định lượng.','Below-5% groups have labels only, with no quantitative arc or width.','低于5%的组仅标注，不绘制定量弧长或带宽。','5%-аас бага бүлэгт зөвхөн шошго, тоон өргөн байхгүй.'],
};
const aw=k=>tr(artWords[k]);
function artDefs(svg){const d=add(svg,'defs',{});const g=add(d,'radialGradient',{id:'art-halo'});add(g,'stop',{offset:0,'stop-color':'#25385e','stop-opacity':.58});add(g,'stop',{offset:1,'stop-color':'#050914','stop-opacity':0});add(svg,'circle',{cx:260,cy:222,r:218,fill:'url(#art-halo)'});return d;}
function grad(d,id,c1,c2,vertical=false){const g=add(d,'linearGradient',{id,x1:'0%',y1:vertical?'100%':'0%',x2:vertical?'0%':'100%',y2:'0%'});add(g,'stop',{offset:'0%','stop-color':c1});add(g,'stop',{offset:'100%','stop-color':c2});return 'url(#'+id+')';}
function seedRand(n){const v=Math.sin(n*127.1+311.7)*43758.5453123;return v-Math.floor(v);}
function particleOrbit(svg, rows) {
 artDefs(svg);
 rows.forEach((d,i)=>{
  const c=d.color||spectrum[i],r=60+i*(120/Math.max(1,rows.length-1)),ang=-Math.PI/2+i*.23;
  add(svg,'circle',{cx:260,cy:222,r,stroke:c,'stroke-opacity':.24,'stroke-width':.8,fill:'none'});
  const summary=d.label+' · '+share(d.percent);
  if(d.percent>0){
   const span=2*Math.PI*d.percent/100, n=Math.ceil(d.percent*5);
   const mark=d.percent===100
    ? add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-opacity':.65,'stroke-width':2})
    : add(svg,'path',{d:arc(r,ang,ang+span),fill:'none',stroke:c,'stroke-opacity':.8,'stroke-width':2});
   mark.classList.add('story-mark');
   mark.setAttribute('tabindex','0');
   mark.setAttribute('role','img');
   mark.setAttribute('aria-label',summary);
   add(mark,'title',{},summary);
   for(let j=0;j<n;j++){
    const q=ang+(j+.5)/n*span,rr=r+(seedRand(i*2001+j)-.5)*15,[x,y]=polar(rr,q);
    add(svg,'circle',{cx:x,cy:y,r:.65+seedRand(j+222*i)*1.7,fill:c,opacity:.25+seedRand(j*5+11)*.65,class:j%8===0?'twinkle':'','aria-hidden':'true','pointer-events':'none'});
   }
  }
  const [x,y]=polar(r,Math.PI/2);
  text(svg,x+7,y+5,summary,{'text-anchor':'start','font-size':11,fill:c});
 });
 text(svg,260,215,t('stageStress'),{'font-size':13,fill:'#aabbd6'});
 text(svg,260,241,rows[0].from+'–'+rows.at(-1).to,{'font-size':27,fill:'#dec79f'});
}
function listeningWave(svg,a){const defs=artDefs(svg),g=grad(defs,'wave-fill','#0a243e','#34cfff',true);const x=54,y=225,w=412,h=130,bw=w/a.length;for(const v of [0,25,50,75,100]){const yy=y-v*h/100;add(svg,'line',{x1:x,x2:x+w,y1:yy,y2:yy,stroke:'#4a637e','stroke-opacity':.3,'stroke-dasharray':'3 5'});text(svg,x-7,yy+4,v+'%',{'text-anchor':'end','font-size':10});}text(svg,260,46,aw('overall'),{'font-size':14,fill:'#dec79f'});a.forEach((d,i)=>{const xx=x+i*bw,top=y-h*d.percent/100;if(d.percent>0){const mid=xx+bw/2;const dpath=`M${xx} ${y} C${xx+bw*.2} ${y} ${mid-bw*.19} ${top} ${mid} ${top} S${xx+bw*.8} ${y} ${xx+bw} ${y}`;add(svg,'path',{d:dpath+' Z',fill:g,'fill-opacity':.85});add(svg,'path',{d:dpath,fill:'none',stroke:'#6ce4ff','stroke-width':1.6});add(svg,'circle',{cx:mid,cy:top,r:2.6,fill:'#d2faff'});}text(svg,xx+bw/2,top-8,share(d.percent),{'font-size':11,fill:'#91e2ff'});text(svg,xx+bw/2,y+19,String(i+1),{'font-size':10});});for(let i=0;i<2;i++){const yy=302+i*53;add(svg,'line',{x1:54,x2:466,y1:yy,y2:yy,stroke:spectrum[i+2],'stroke-opacity':.35,'stroke-dasharray':'3 7'});text(svg,260,yy-9,t('age')+' · '+t('awaiting'),{'font-size':11,fill:'#aabbd6'});}}
function compositionFlow(svg,a){const defs=artDefs(svg),scale=a.length>8?1.5:2.2,positive=a.filter(d=>d.percent>0),total=positive.reduce((s,d)=>s+d.percent*scale,0),gap=14,top=(380-total-gap*(a.length-1))/2+32;let sy=222-total/2,dy=top;const trunk=sy; text(svg,96,34,aw('genreOnly'),{'font-size':12,fill:'#dec79f'});text(svg,420,34,aw('noLinks'),{'font-size':11,fill:'#aabbd6'});a.forEach((d,i)=>{const c=d.color,h=d.percent*scale,yy=dy; if(h){const g=grad(defs,'flow-'+i,c,spectrum[(i+3)%spectrum.length]);const path=`M104 ${sy} C173 ${sy} 207 ${yy} 278 ${yy} L278 ${yy+h} C207 ${yy+h} 173 ${sy+h} 104 ${sy+h} Z`;add(svg,'path',{d:path,fill:g,'fill-opacity':.9,stroke:c,'stroke-opacity':.17});add(svg,'rect',{x:278,y:yy,width:12,height:h,fill:c,rx:1});sy+=h;}else add(svg,'line',{x1:278,x2:290,y1:yy,y2:yy,stroke:c,'stroke-dasharray':'2 2'});text(svg,300,yy+h/2+4,`${i+1} · ${share(d.percent)}`,{'text-anchor':'start','font-size':10,fill:c});dy+=h+gap;});if(total>0)add(svg,'rect',{x:85,y:trunk,width:19,height:total,fill:'#57b8d7',rx:2});add(svg,'rect',{x:406,y:105,width:99,height:210,rx:10,fill:'#101827',stroke:'#576b8c','stroke-dasharray':'5 7'});text(svg,455,182,'STRESS',{'font-size':10});text(svg,455,205,'×',{'font-size':18,fill:'#dec79f'});text(svg,455,228,'PURPOSE',{'font-size':10});text(svg,455,267,'—',{'font-size':20});}
function culturalRing(svg,a){const defs=artDefs(svg);const left=-Math.PI/2,right=left+Math.PI;add(svg,'path',{d:arc(171,right,left+Math.PI*2),stroke:'#647995','stroke-dasharray':'4 7','stroke-opacity':.55,fill:'none','stroke-width':1.5});text(svg,140,222,t('culture'),{'font-size':13,fill:'#aabbd6'});text(svg,140,241,'—',{'font-size':20,fill:'#aabbd6'});const sector=Math.PI/a.length; a.forEach((d,i)=>{const angle=left+(i+.5)*sector,c=d.color,p=polar(171,angle),q=polar(198,angle),start=angle-sector*.42,end=angle+sector*.42;add(svg,'path',{d:arc(171,start,end),stroke:c,'stroke-opacity':.17,'stroke-width':10,fill:'none'});if(d.percent>0){const span=(end-start)*d.percent/100;add(svg,'path',{d:arc(171,angle-span/2,angle+span/2),stroke:c,'stroke-width':10,fill:'none'});const g=grad(defs,'chord-'+i,c,spectrum[(i+4)%spectrum.length]);const b1=polar(157,angle-span/2),b2=polar(157,angle+span/2);const w=d.percent*.22;add(svg,'path',{d:`M263 ${222-w/2} Q310 ${222-w/2} ${b1[0]} ${b1[1]} L${b2[0]} ${b2[1]} Q310 ${222+w/2} 263 ${222+w/2} Z`,fill:g,'fill-opacity':.65});}text(svg,q[0],q[1]+3,`${i+1}`,{'font-size':10,fill:c});});add(svg,'circle',{cx:260,cy:222,r:23,fill:'#0b1526',stroke:'#dec79f','stroke-opacity':.6});text(svg,260,226,'DNA',{'font-size':10,fill:'#dec79f'});text(svg,260,430,aw('noLinks'),{'font-size':11,fill:'#dec79f'});}

function draw(key, usePrecision=precision){
 const a=['minutes','stress','genres'].includes(key)?rows(key):[];
 const svg=baseSvg(chapterTitle(chapters.find(chapter=>chapter[0]===key)));
 const has=records()?.ready&&a.length;
 if(key==='overview'&&records()?.ready){
   rings(svg);
   text(svg,260,230,fmt(records().sample),{'font-size':68,fill:'#dec79f'});
   text(svg,260,272,sampleLabel(),{'font-size':16});
   return svg;
 }
 const panel=panelFor(key);
 if(panel&&customCharts.has(key))return paintV2(svg,key,key==='purpose'?purposeRank(panel):panel,usePrecision,{
  add,text,label,share:key==='flow'?flowShare:share,fmt,groupName:key==='purpose'?purposeName:groupName,
  term:word=>word==='groupSample'?sampleLabel():t(word),
 });
 if(usePrecision&&has){const h=Math.min(48,370/a.length);a.forEach((d,i)=>{const y=42+i*h; text(svg,15,y,d.label,{'text-anchor':'start','font-size':11});add(svg,'rect',{x:15,y:y+7,width:390,height:Math.max(8,h-22),rx:3,fill:'#25344d'});if(d.percent>0)add(svg,'rect',{x:15,y:y+7,width:390*d.percent/100,height:Math.max(8,h-22),rx:3,fill:d.color});text(svg,505,y+14,share(d.percent),{'text-anchor':'end','font-size':12,fill:d.color});});label(svg,210,437,'0% — 100%');return svg;}
 if(key==='genres'&&has){rings(svg);add(svg,'circle',{cx:260,cy:222,r:36,fill:'#14233a',stroke:'#dec79f'});text(svg,260,219,'MUSIC',{'font-size':12,fill:'#dec79f'});text(svg,260,235,'DNA',{'font-size':12,fill:'#dec79f'});a.forEach((d,i)=>{const ang=-Math.PI/2+i*2*Math.PI/a.length;const [x,y]=polar(a.length>8&&i%2?145:175,ang);add(svg,'line',{x1:260,y1:222,x2:x,y2:y,stroke:d.color,'stroke-opacity':.22});if(d.percent>0){const r=32*Math.sqrt(d.percent/100);add(svg,'circle',{cx:x,cy:y,r:r*1.9,fill:d.color,opacity:.08});add(svg,'circle',{cx:x,cy:y,r,fill:d.color,'fill-opacity':.77,stroke:d.color,'stroke-width':1});}else add(svg,'circle',{cx:x,cy:y,r:4,fill:'none',stroke:d.color,'stroke-dasharray':'2 2'});text(svg,x,y+3,String(i+1),{'font-size':10,fill:'#fff'});add(svg,'title',{},d.label+' '+share(d.percent));label(svg,x,Math.min(440,y+36),share(d.percent));});return svg;}
 if(key==='stress'&&has){particleOrbit(svg,a);return svg;}
 if(key==='minutes'&&has){rings(svg);for(const v of [25,50,75,100])label(svg,260,222-v*1.92+12,v+'%');a.forEach((d,i)=>{const ang=-Math.PI/2+(i+.5)*2*Math.PI/a.length;const [x,y]=polar(195,ang);add(svg,'line',{x1:260,y1:222,x2:x,y2:y,stroke:'#465b7d','stroke-opacity':.45});if(d.percent>0)add(svg,'path',{d:arc(d.percent*1.92,ang-.38,ang+.38),fill:'none',stroke:d.color,'stroke-width':9,'stroke-linecap':'round'});const [lx,ly]=polar(208,ang);text(svg,lx,ly,`${i+1} · ${share(d.percent)}`,{'font-size':11,fill:d.color});});text(svg,260,228,'MIN',{'font-size':11,fill:'#dec79f'});return svg;}
 if(key==='correlation'&&coefficient()!==null){const r=coefficient();add(svg,'line',{x1:45,y1:230,x2:475,y2:230,stroke:'#677c9c','stroke-width':2});for(const v of [-1,-.5,0,.5,1]){const x=260+v*215;add(svg,'line',{x1:x,x2:x,y1:222,y2:239,stroke:'#677c9c'});label(svg,x,258,fmt(v,1));}const x=260+r*215;add(svg,'circle',{cx:x,cy:230,r:24,fill:'#8da6f5',opacity:.14});add(svg,'circle',{cx:x,cy:230,r:7,fill:'#dec79f'});text(svg,x,193,'ρ ≈ '+fmt(r,usesV2()?2:1),{'font-size':22,fill:'#dec79f'});return svg;}
 if(key==='fingerprint'){rings(svg);for(const [r,v,c,max] of [[115,minutes,'#8da6f5',1440],[160,stress,'#e5c36e',10]]){add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-opacity':.2,'stroke-width':14});if(v!==null)ringArc(svg,r,v/max*100,c,12);}text(svg,260,210,minutes===null?'—':fmt(minutes)+' '+tx('min'),{'font-size':20,fill:'#8da6f5'});text(svg,260,242,stress===null?'—':fmt(stress)+'/10',{'font-size':20,fill:'#e5c36e'});return svg;}
 // Approved marginals may be shown, never fabricated joint links.
 {rings(svg);text(svg,260,222,records()?t('noData'):noReleaseMessage(),{'font-size':15,fill:'#dec79f'});}return svg;
}
function values(key) {
 if(key==='overview'){
  const release=records();
  if(!release?.ready)return [];
  const fields=[[sampleLabel(),fmt(release.sample)]];
  if(release.period){
   const format=new Intl.DateTimeFormat(languages[L()],{year:'numeric',month:'long',timeZone:'UTC'});
   const month=label=>format.format(new Date(label+'-01T00:00:00Z'));
   fields.push([t('surveyWindow'),month(release.period.startMonth)+' – '+month(release.period.endMonth)]);
  }
  return fields;
 }
 const panel=panelFor(key);
 if(panel&&customCharts.has(key)){
  if(key==='flow')return panel.rows.map(row=>[[row.stress,row.genre,row.purpose].map(groupName).join(' · '),flowShare(row.percent)]);
  if(key==='emotion')return panel.rows.map(row=>[groupName(row.label),fmt(row.mean,1)+' / 10']);
  if(panel.rows[0]?.values)return panel.rows.flatMap(row=>row.values.map(value=>[
   groupName(row.label)+' ('+sampleLabel()+' '+fmt(row.sample)+') · '+groupName(value.label),share(value.percent)
  ]));
  const name=key==='purpose'?purposeName:groupName;
  return (key==='purpose'?purposeRank(panel):panel).rows.map(row=>[name(row.label),share(row.percent)]);
 }
 if(['genres','minutes','stress'].includes(key))return rows(key).map(row=>[row.label,share(row.percent)]);
 if(key==='correlation'&&coefficient()!==null)return [['Spearman ρ','≈ '+fmt(coefficient(),usesV2()?2:1)]];
 if(key==='fingerprint')return [[t('yourTime'),minutes===null?'—':fmt(minutes)],[t('yourStress'),stress===null?'—':fmt(stress)]];
 return [];
}
function captionFor(key,c) {
 if(!records()&&key!=='fingerprint')return noReleaseMessage();
 if(!usesV2())return customCharts.has(key)?t('publicV1Withheld'):key==='stress'?tr(c[4])+' '+aw('particles')+' '+aw('unknown'):tr(c[4]);
 if(isExpanded()&&['stress','minutes','genres','correlation'].includes(key)) {
  return key==='stress'?tr(c[4])+' '+aw('particles')+' '+aw('unknown'):tr(c[4]);
 }
 const panel=key==='stress' ? panelFor('stressBands') ?? panelFor('stress') : panelFor(key);
 if(!panel&&key!=='overview'&&key!=='fingerprint')return missingChart(key);
 const method=key==='flow'?t('flowMethod'):key==='emotion'?t('emotionMethod'):key==='stress'?t('stressMethod'):
  key==='correlation'?t('correlationLimits'):panel?.rows?.[0]?.values?t('matrixMethod'):tr(c[4]);
 const reviewMethod=(isReview()||isExpanded())&&reviewMethodKeys[key]?t(reviewMethodKeys[key]):'';
 const details=key==='stress'&&reviewMethod?reviewMethod:[method,reviewMethod].filter(Boolean).join(' ');
 return details+(panel?.sample?' · '+(isExpanded()?t('minimumSample'):sampleLabel())+' '+fmt(panel.sample):'')+(key==='stress'?' '+aw('particles')+' '+aw('unknown'):'');
}
function renderVisual() {
 const c=chapters[active],key=c[0],visual=$('story-visual');
 const toggle=['minutes','stress','genres'].includes(key)||customCharts.has(key)&&!!panelFor(key);
 $('story-visual-title').textContent=chapterTitle(c);
 const dataSource=$('story-visual-source');
 dataSource.hidden=!records()?.ready;
 dataSource.textContent=records()?.ready?sourceLabel():'';
 visual.dataset.motion=reduced?'off':'on';
 if(visual.dataset.chapter!==key)visual.dataset.chapter=key;
 $('story-art').setAttribute('aria-pressed',String(!precision||!toggle));
 $('story-precision').setAttribute('aria-pressed',String(precision&&toggle));
 $('story-precision').disabled=!toggle;
 $('story-art').disabled=!toggle;
 $('story-motion').setAttribute('aria-pressed',String(reduced));
 $('story-graphic').replaceChildren(draw(key));
 $('story-caption').textContent=captionFor(key,c);
 const data=values(key);
 $('story-legend').replaceChildren(...data.map(v=>{
  const span=el('span',v[0]+' · ');
  span.append(el('b',v[1]));
  return span;
 }));
 const table=$('story-values'), header=el('tr');
 header.append(el('th',t('label')),el('th',t('value')));
 table.replaceChildren(header);
 for(const value of data){
  const row=el('tr');
  row.append(el('td',value[0]),el('td',value[1]));
  table.append(row);
 }
 if(!data.length){
  const row=el('tr'),cell=el('td',t('noData'));
  cell.colSpan=2;
  row.append(cell);
  table.append(row);
 }
}
function choose(i,scroll=false) {
 if(i<0||i>=chapters.length)return;
 active=i;
 const key=chapters[i][0];
 document.querySelectorAll('.story-step').forEach((section,j)=>{
  if(i===j)section.setAttribute('aria-current','step');
  else section.removeAttribute('aria-current');
 });
 [...$('story-nav').children].forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
 $('story-progress').max=chapters.length;
 $('story-progress').value=i+1;
 renderVisual();
 if(scroll){
  const target=$('chapter-'+key);
  const title=$('story-visual-title');
  title.tabIndex=-1;
  title.focus({preventScroll:true});
  if(compactStory.matches){
   const offset=Math.min($('story-visual').offsetHeight+16,readingAnchor()-40);
   const top=window.scrollY+target.getBoundingClientRect().top-offset;
   window.scrollTo({top,behavior:'auto'});
  }else target.scrollIntoView({behavior:'auto',block:'center'});
 }
}
function rangeInput(kind,max,label,chapter){const wrap=el('div',undefined,'story-input');const id='input-'+kind+'-'+chapter;const l=el('label',label);l.htmlFor=id;const output=el('output',kind==='minutes'?(minutes===null?t('choose'):fmt(minutes)):(stress===null?t('choose'):fmt(stress)));const input=el('input');input.type='range';input.id=id;input.min='0';input.max=String(max);input.value=String(kind==='minutes'?(minutes??60):(stress??5));input.setAttribute('aria-label',label);const change=()=>{if(kind==='minutes')minutes=Number(input.value);else stress=Number(input.value);output.textContent=fmt(Number(input.value));document.querySelectorAll(`input[data-kind="${kind}"]`).forEach(n=>{n.value=input.value;n.nextElementSibling.textContent=output.textContent;});updateInsights();renderVisual();};input.addEventListener('input',change);input.addEventListener('change',change);input.dataset.kind=kind;wrap.append(l,input,output);return wrap;}
function updateInsights(){for(const c of chapters){const n=$('insight-'+c[0]);if(n)n.textContent=insight(c[0]);}const mine=$('my-band');if(mine){const b=rows('minutes').find(r=>minutes!==null&&minutes>=r.from&&minutes<=r.to);mine.textContent=minutes===null?t('choose'):b?t('yourBand')+': '+b.label+' · '+share(b.percent):t('noData');}}

const atlasCharts=['stress','minutes','genres','correlation','purpose','flow','resonance','culture','generation','emotion','gender','status','frequency','frequencyStress','durationStress','ageOverview','genderOverview','cultureOverview','statusOverview'];

function renderAtlas() {
 const root=$('live-atlas'),grid=$('live-atlas-grid');
 const entries=atlasCharts.map(key=>({key,data:values(key)})).filter(entry=>entry.data.length);
 root.hidden=!entries.length;
 $('live-atlas-title').textContent=t(isReview()?'reviewAtlasTitle':'liveAtlasTitle');
 $('live-atlas-note').textContent=(dataState.error?tx('stale')+' ':'')+sourceLabel();
 grid.replaceChildren();
 for(const {key,data} of entries){
  const chapterIndex=chapters.findIndex(chapter=>chapter[0]===key);
  const chapter=chapters[chapterIndex];
  const card=el('article',undefined,'atlas-card');
  card.dataset.chart=key;
  const graphic=draw(key,false);
  for(const definition of graphic.querySelectorAll('[id]')){
   const id=definition.id;
   const unique='atlas-'+key+'-'+id;
   definition.id=unique;
   for(const element of graphic.querySelectorAll('*')){
    for(const attr of ['fill','stroke','filter','clip-path','mask']){
     if(element.getAttribute(attr)==='url(#'+id+')')element.setAttribute(attr,'url(#'+unique+')');
    }
   }
  }
  const frame=el('div',undefined,'atlas-live');
  frame.append(graphic);
  const list=el('ul',undefined,'atlas-values');
  for(const [name,metric] of data)list.append(el('li',name+' · '+metric));
  const link=el('a',t('openChapter'),'story-btn');
  link.href='#chapter-'+key;
  link.addEventListener('click',event=>{event.preventDefault();choose(chapterIndex,true);});
  card.append(el('h3',chapterTitle(chapter)),frame,el('p',captionFor(key,chapter),'story-note'),list,link);
  grid.append(card);
 }
}

function renderContent() {
 document.querySelectorAll('[data-story]').forEach(node=>node.textContent=t(node.dataset.story));
 $('story-limits').textContent=t('v2Limits');
 const result=records();
 $('story-source').textContent=(isExpanded()?t('expandedV2Note'):usesV2()?t('v2Note'):tx('note')+' '+tx('percentNote'))+' '+t('rounding');
 const {error,checkedAt,pending}=dataState;
 const errorText=error==='schema'?t('schemaError'):tx('unavailable');
 const status=error?(result?tx('stale')+' '+errorText:errorText):
  result?(result.ready?sourceLabel():tx('insufficient')):tx('loading');
 $('story-status').textContent=status;
 $('story-sample').textContent=result?.ready?(isReview()?t('reviewSample'):tx('sample'))+' · '+fmt(result.sample):'—';
 $('story-refresh').disabled=pending;
 const timestamps=$('story-timestamps');
 timestamps.hidden=!checkedAt;
 if(!timestamps.hidden){
  const formatter=new Intl.DateTimeFormat(languages[L()],{dateStyle:'medium',timeStyle:'short'});
  const compiled=result?.generatedAt?formatter.format(new Date(result.generatedAt)):t('unknownGeneratedAt');
  const sourceTime=result?.sourceModifiedAt?formatter.format(new Date(result.sourceModifiedAt)):null;
  const expandedDate=result?.expandedAt?new Intl.DateTimeFormat(languages[L()],{dateStyle:'medium',timeZone:'UTC'}).format(new Date(result.expandedAt)):null;
  timestamps.textContent=[sourceTime&&t('purposeSourceTime')+' · '+sourceTime,
   expandedDate?t('expansionDate')+' · '+expandedDate:usesV2()&&t('generatedAt')+' · '+compiled,
   t('checked')+' · '+formatter.format(checkedAt)].filter(Boolean).join(' / ');
 }
 $('story-progress').setAttribute('aria-label',t('progress'));
 updateInsights();
 renderVisual();
 renderAtlas();
 $('story-runtime').textContent='R20261209.2 · '+t('runtimeReady');
}
function build() {
 observer?.disconnect();
 $('story-nav').replaceChildren();
 $('story-steps').replaceChildren();
 chapters.forEach((c,i)=>{
  const [key]=c,title=chapterTitle(c);
  const button=el('button',title,'story-btn');
  button.type='button';
  button.addEventListener('click',()=>choose(i,true));
  $('story-nav').append(button);
  const section=el('section',undefined,'story-step');
  section.id='chapter-'+key;
  section.dataset.index=i;
  const card=el('div',undefined,'story-card');
  card.append(el('p',title,'story-kicker'),el('h2',tr(c[2])),el('p',tr(c[3])));
  if(key==='minutes'||key==='fingerprint'){
   card.append(rangeInput('minutes',1440,t('yourTime'),key));
   if(key==='fingerprint')card.append(rangeInput('stress',10,t('yourStress'),key));
   else {const mine=el('p',t('choose'),'story-note');mine.id='my-band';card.append(mine);}
   card.append(el('p',t('local'),'story-note'));
  }
  const analysis=el('div',undefined,'story-insight'), result=el('span',insight(key));
  result.id='insight-'+key;
  analysis.append(el('strong',t('insight')),result);
  card.append(analysis);
  section.append(card);
  $('story-steps').append(section);
 });
 choose(active);
 renderContent();
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(scheduleChapterUpdate,{
   rootMargin:matchMedia('(max-width:800px)').matches?'-66% 0px -14% 0px':'-40% 0px -35% 0px',
   threshold:0
  });
  document.querySelectorAll('.story-step').forEach(section=>observer.observe(section));
 }
}
const compactStory=matchMedia('(max-width:800px)');
function readingAnchor() {
 return compactStory.matches
  ?Math.max(innerHeight*.72,Math.min(innerHeight*.88,$('story-visual').offsetHeight+50))
  :innerHeight*.5;
}
function scheduleChapterUpdate() {
 if(scrollFrame)return;
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0;
  const anchor=readingAnchor();
  const section=[...document.querySelectorAll('.story-step')].find(node=>{
   const rect=node.getBoundingClientRect();
   return rect.top<=anchor&&rect.bottom>anchor;
  });
  if(section&&Number(section.dataset.index)!==active)choose(Number(section.dataset.index));
 });
}
window.addEventListener('scroll',scheduleChapterUpdate,{passive:true});

releaseStore.subscribe(state=>{
 const onlyPendingChanged=dataState.data===state.data&&dataState.error===state.error&&dataState.checkedAt===state.checkedAt;
 dataState=state;
 if(onlyPendingChanged)$('story-refresh').disabled=state.pending;
 else renderContent();
});

matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',e=>{if(motionOverride===null){reduced=e.matches;renderVisual()}});
function setPrecision(next) {
 if(precision===next)return;
 precision=next;
 renderVisual();
}
$('story-art').addEventListener('click',()=>setPrecision(false));
$('story-precision').addEventListener('click',()=>setPrecision(true));
$('story-motion').addEventListener('click',()=>{motionOverride=!reduced;reduced=motionOverride;renderVisual()});
$('story-refresh').addEventListener('click',releaseStore.refresh);
$('language').addEventListener('change',build);
document.querySelectorAll('[data-atlas-chapter]').forEach(link=>link.addEventListener('click',event=>{
 const index=chapters.findIndex(chapter=>chapter[0]===link.dataset.atlasChapter);
 if(index>=0){event.preventDefault();choose(index,true);}
}));
build();
