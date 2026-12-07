import {fetchPublicSummary} from '../assets/scripts/api/public-summary.js?v=duration-bands-20261208';
import {genres,translations} from '../assets/scripts/i18n/results.js';
// The public page never requests raw responses, private APIs or new cross-tabs.
const languages=['ko','vi','en','zh','mn'];
const W={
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
const chapters=[
 ['minutes','Rhythm of Listening',['하루에 얼마나 오래 음악을 듣나요?','Mỗi ngày bạn nghe nhạc bao lâu?','How long do you listen each day?','你每天听音乐多久？','Та өдөрт хэр удаан хөгжим сонсдог вэ?'],['먼저 자신의 청취 시간을 선택하고 공개 분포에서 위치를 확인하세요.','Bắt đầu bằng cách chọn thời lượng của mình rồi tìm nhóm tương ứng trong phân bố công khai.','Start with your own listening time and find the corresponding released band.','先选择自己的聆听时长，再查看所在公开区间。','Өөрийн сонсох хугацааг сонгоод нийтэлсэн бүлгээ олоорой.'],['각 부채꼴의 각도는 시간 그룹, 호의 반지름은 공개 비율입니다. 시간 순환을 뜻하지 않습니다.','Mỗi hướng là một khoảng thời lượng; bán kính cung biểu thị tỷ lệ. Không phải chu kỳ thời gian.','Angles identify duration bands; arc radii encode released shares, not time cycles.','方向区分时长组，弧的半径表示比例，并非时间周期。','Өнцөг нь хугацааны бүлэг, нумын радиус нь хувийг илтгэнэ. Цагийн мөчлөг биш.']],
 ['stress','Stress Orbit',['우리의 스트레스는 어디에 모일까요?','Mức độ căng thẳng tập trung ở đâu?','Where do stress scores cluster?','压力评分集中在哪里？','Стрессийн оноо хаана төвлөрдөг вэ?'],['지난 7일의 자기 보고 스트레스 분포를 살펴봅니다.','Quan sát phân bố stress tự báo cáo trong bảy ngày qua.','Explore self-reported stress over the past seven days.','观察过去七天的自报压力分布。','Сүүлийн долоо хоногийн өөрийн үнэлсэн стрессийн тархалтыг харна.'],['고리마다 하나의 점수 구간입니다. 색과 반지름은 구간을 구분하고, 채워진 호의 비율은 공개 비율입니다.','Mỗi quỹ đạo là một khoảng điểm. Màu và bán kính phân biệt nhóm; phần cung được tô biểu thị tỷ lệ.','Each orbit is a score band. Color and radius identify bands; the filled fraction of each ring encodes the share.','每条轨道代表一个评分区间；颜色和半径区分组别，填充弧比例表示占比。','Тойрог бүр нэг онооны бүлэг; өнгө ба радиус бүлгийг ялгаж, дүүрсэн нум хувь хэмжээг илтгэнэ.']],
 ['genres','Genre Constellation',['스트레스를 받을 때 어떤 음악을 찾나요?','Khi căng thẳng, chúng ta tìm đến âm nhạc nào?','What music do we turn to when stressed?','压力下我们会选择什么音乐？','Стресстэй үед бид ямар хөгжим сонгодог вэ?'],['선택한 장르의 공개 비율을 별자리로 비교합니다.','So sánh tỷ lệ lựa chọn thể loại qua chòm sao âm nhạc.','Compare released genre shares in a musical constellation.','在音乐星座中比较已公开的类型选择比例。','Хөгжмийн оддын зургаар нийтэлсэн төрлийн хувийг харьцуулна.'],['별의 중심 원 면적은 공개 비율에 비례합니다. 위치와 연결선은 배치 구조일 뿐 상관이 아닙니다.','Diện tích lõi sao tỷ lệ với tỷ lệ công khai. Vị trí và đường nối chỉ là cấu trúc bố trí, không phải tương quan.','Star-core area is proportional to the released share. Positions and links are layout, not correlations.','星核面积与公开比例成正比；位置及连线仅为布局，不代表相关性。','Одны төвийн талбай нь хувьтай пропорциональ. Байрлал ба шугам нь зохиомж, корреляц биш.']],
 ['correlation','Resonance',['오래 들을수록 스트레스가 낮을까요?','Nghe lâu hơn có đi cùng stress thấp hơn?','Is longer listening associated with lower stress?','听得更久是否伴随更低压力？','Удаан сонсох нь бага стресстэй холбоотой юу?'],['두 분포만으로 개인 간 관계를 추정할 수 없습니다. 공개된 순위 상관을 확인합니다.','Hai phân bố riêng không cho biết mối liên hệ từng người. Hãy xem tương quan thứ hạng đã công bố.','Two separate distributions cannot establish individual association. Examine the released rank correlation.','两个单独分布不能说明个体关系，请查看公开秩相关。','Хоёр тусдаа тархалт хувь хүний холбоог тогтоохгүй. Нийтэлсэн эрэмбийн корреляцыг харна.'],['−1에서 +1까지의 축에 공개된 ρ를 표시합니다. 공개 API에는 신뢰구간이 없습니다.','Trục −1 đến +1 đánh dấu ρ công khai. API không có khoảng tin cậy.','The axis from −1 to +1 marks released ρ. The API has no confidence interval.','−1至+1的轴标记公开ρ，API没有置信区间。','−1-ээс +1 хүртэлх тэнхлэг нийтэлсэн ρ-г тэмдэглэнэ. API итгэлцлийн интервалгүй.']],
 ['generation','Generation Waves',
  ['연령별 청취 습관은 다를까요?','Các nhóm tuổi có thói quen nghe khác nhau không?','Do age groups listen differently?','不同年龄组的聆听习惯有差异吗？','Насны бүлгүүд өөрөөр сонсдог уу?'],
  ['현재 공개된 수치는 전체 응답자의 청취 시간 분포입니다. 연령별 비교를 위한 집계는 아직 공개되지 않았습니다.','Các số liệu công khai hiện mô tả thời lượng nghe của toàn bộ mẫu. Chưa có dữ liệu công bố để so sánh theo độ tuổi.','The current release shows listening time across the full sample. Age-group comparisons are awaiting an approved release.','当前公布的是全样本的聆听时长分布。年龄组对比数据尚未获准公开。','Одоогийн нийтэлсэн дүн нь нийт түүврийн сонсох хугацааг харуулна. Насны бүлгийг харьцуулах дүн хараахан нийтлэгдээгүй.'],
 ],
 ['fingerprint','Music Fingerprint',['나의 음악 지문은 어떤 모습일까요?','Dấu vân tay âm nhạc của bạn trông như thế nào?','What does your listening fingerprint look like?','你的聆听指纹是什么样子？','Таны сонсох хээ ямар харагдах вэ?'],['나만의 시간과 점수를 입력하면 두 개의 고리가 변합니다. 다른 참가자의 개인정보는 사용하지 않습니다.','Nhập thời lượng và stress để tạo hai vòng riêng của bạn. Không sử dụng hồ sơ của người tham gia khác.','Enter your own time and stress to shape two rings. No other participant’s profile is used.','输入自己的时长与压力生成两个圆环，不使用其他参与者的个人资料。','Өөрийн хугацаа, стрессийг оруулаад хоёр цагираг үүсгэ. Бусдын хувийн мэдээлэл ашиглахгүй.'],W.personalNote],
 ['flow','Emotional Flow',['어떤 음악 장르를 선택했을까요?','Những thể loại nhạc nào được chọn?','Which music genres were selected?','受访者选择了哪些音乐类型？','Ямар хөгжмийн төрлүүдийг сонгосон бэ?'],['공개 집계에서 장르별 선택 비율을 비교합니다. 스트레스 수준이나 청취 목적과 교차한 집계는 아직 공개되지 않았습니다.','So sánh tỷ lệ chọn thể loại trong bản tổng hợp công khai. Dữ liệu theo mức căng thẳng hoặc mục đích nghe chưa được công bố.','Compare genre selection shares in the public release. Breakdowns by stress level or purpose of listening have not been published.','比较公开汇总中各音乐类型的选择比例。按压力水平或聆听目的细分的数据尚未公开。','Нийтэлсэн дүнгээр хөгжмийн төрөл бүрийн сонголтын хувийг харьцуулна. Стрессийн түвшин эсвэл сонсох зорилгоор задалсан дүн нийтлэгдээгүй.']],
 ['culture','Cultural Resonance',['문화적 배경과 음악 선택은 연결될까요?','Nền văn hóa có liên hệ với lựa chọn âm nhạc không?','Is cultural background related to genre choice?','文化背景是否与音乐选择相关？','Соёлын орчин хөгжмийн сонголттой холбоотой юу?'],['문화적 배경은 국적과 같지 않습니다. 공개된 문화권별 장르 집계가 필요합니다.','Nền văn hóa không đồng nghĩa với quốc tịch. Cần bảng chéo văn hóa và thể loại được duyệt.','Cultural background is not nationality. Approved culture-by-genre aggregates are required.','文化背景不等于国籍，需要获准公开的文化与类型交叉统计。','Соёлын орчин нь иргэншил биш. Зөвшөөрөлтэй соёл-төрлийн хүснэгт хэрэгтэй.'],['검증된 연결의 두께만 공동 응답 수를 나타냅니다. 현재 구조만 설명합니다.','Độ dày đường nối chỉ mã hóa số phản hồi chung đã được xác minh. Hiện chỉ giải thích cấu trúc.','Widths would encode verified shared responses. Only the structure is shown now.','线宽将表示经核实的共同回答数，目前仅说明结构。','Шугамын өргөн баталгаажсан хамтарсан хариултыг илтгэнэ. Одоогоор бүтцийг тайлбарлана.']]
];
const $=id=>document.getElementById(id);const L=()=>Math.max(0,languages.indexOf(document.documentElement.lang));const tr=a=>a[L()];const t=k=>tr(W[k]);const tx=k=>tr(translations[k]);const fmt=(x,d=0)=>new Intl.NumberFormat(languages[L()],{maximumFractionDigits:d}).format(x);const share=p=>p===0?'< 5%':'≈ '+fmt(p)+'%';
const color=['#8da6f5','#63d1c0','#e5c36e','#b69af4','#ee9dbf','#e99b79','#8ed5f3','#a4b9df'];const genreColor={classical_piano:'#48afff',ballad:'#ff58b0',hiphop_rnb:'#ffb93f',pooled:'#37dfc6',lofi_ambient:'#ad75ff'};
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let latest=null,failed=false,pending=false,lastAttempt=0,active=0,precision=false,reduced=motionPreference.matches,minutes=null,stress=null,observer;
let generationEntrance;
let storyFlowChart;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const ns='http://www.w3.org/2000/svg';const S=(tag,attrs={},text)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n};const add=(p,tag,a,text)=>{const n=S(tag,a,text);p.append(n);return n};const text=(p,x,y,s,attrs={})=>add(p,'text',{x,y,fill:'#dce6f8','font-size':12,'text-anchor':'middle',...attrs},s);
const polar=(r,a)=>[260+r*Math.cos(a),222+r*Math.sin(a)];const arc=(r,a,b)=>{const p=polar(r,a),q=polar(r,b);return `M${p[0]} ${p[1]} A${r} ${r} 0 ${b-a>Math.PI?1:0} 1 ${q[0]} ${q[1]}`};
function rows(key){if(!latest?.ready)return [];return (latest[key]||[]).map((v,i)=>({label:key==='genres'?tr(genres[v.key]):(v.from===v.to?fmt(v.from):key==='minutes'&&v.to===1440?'≥ '+fmt(v.from):fmt(v.from)+'–'+fmt(v.to))+' '+tx(key==='minutes'?'min':'point'),percent:v.percent,color:key==='stress'?spectrum[i]:key==='genres'?(genreColor[v.key]||color[i%color.length]):color[i%color.length],key:v.key,from:v.from,to:v.to}));}
function insight(key){if(key==='flow')return insight('genres');if(key==='culture')return (rows('genres').length?aw('overall')+': '+insight('genres')+' ':'')+aw('noLinks')+'.';if(key==='fingerprint')return t('local');if(!latest?.ready)return tx(failed?'unavailable':'insufficient');if(key==='correlation'){const r=latest.correlation;return r===null?tx('insufficient'):(r<0?t('corrNeg'):r>0?t('corrPos'):t('corrZero'))+' ρ ≈ '+fmt(r,1)+'. '+tx('assocNote');}const a=key==='generation'?generationBands():rows(key);if(!a.length)return tx('insufficient');const max=Math.max(...a.map(x=>x.percent));if(max===0)return t('rounding');const top=a.filter(x=>x.percent===max);return t('biggest')+top.map(x=>x.label).join(' / ')+' · '+share(max)+'. '+(top.length>1?t('tie')+' ':'')+(key==='genres'&&a.some(x=>x.key==='pooled')?t('pooledNote'):'');}
function rings(svg){for(const r of [48,96,144,192])add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:'#324561','stroke-dasharray':'3 6','stroke-width':.8});}
function stars(svg){for(let i=0;i<95;i++)add(svg,'circle',{cx:(i*137.51+21)%520,cy:(i*83.91+10)%440,r:i%17===0?1.1:.55,fill:'#ccdfff',opacity:.14+(i%5)*.04,class:'twinkle'});}
function label(svg,x,y,s){text(svg,x,y,s,{'font-size':11,fill:'#aabbd6'});}
function baseSvg(title){const svg=S('svg',{viewBox:'0 0 520 450',role:'img','aria-label':title});add(svg,'title',{},title);stars(svg);return svg;}
function ringArc(svg,r,p,c,width=10){if(p<=0)return;if(p>=100)add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-width':width});else add(svg,'path',{d:arc(r,-Math.PI/2,-Math.PI/2+2*Math.PI*p/100),fill:'none',stroke:c,'stroke-width':width});}

const spectrum=['#ff952e','#ef47d3','#36dfff','#8d79ff','#76ed9f','#ff587e','#fbe477','#4da9ff','#dc8dff','#64e9ce','#ffb5a2','#b3d7ff','#a5b4c7'];
const artWords={
 overall:['전체 공개 분포','Phân bố công khai toàn mẫu','Overall released distribution','整体公开分布','Нийтэлсэн нийт тархалт'],
 noLinks:['교차 연결 미공개','Liên kết chéo chưa công bố','Cross-links not released','交叉连接未公开','Хөндлөн холбоо нийтлээгүй'],
 particles:['빛 입자는 장식입니다. 호 길이만 비율을 표시합니다.','Hạt sáng chỉ trang trí; độ dài cung mã hóa tỷ lệ.','Particles are decorative; only arc length encodes share.','光粒仅为装饰；仅弧长编码比例。','Гэрлийн цэгүүд чимэглэл; нумын урт хувийг илэрхийлнэ.'],
 wave:['각 능선은 전체 표본의 청취 시간 구간입니다. 기준선부터 정상까지의 높이가 공개 비율입니다. 너비와 면적에는 수치 의미가 없습니다.','Mỗi dãy núi là một khoảng thời lượng nghe của toàn mẫu. Độ cao từ đường cơ sở đến đỉnh biểu thị tỷ lệ công khai. Độ rộng và diện tích chỉ dùng để tạo hình.','Each ridge represents a listening-time band in the full sample. Height above its own baseline encodes the released share. Width and area are decorative.','每条山脊代表全样本的一个聆听时长区间。从基线到顶点的高度表示公开比例，宽度与面积仅用于造型。','Нуруу бүр нийт түүврийн сонсох хугацааны нэг бүлгийг дүрсэлнэ. Сууриас оргил хүртэлх өндөр нь нийтэлсэн хувь. Өргөн ба талбай нь чимэглэл.'],
 wavePrecision:['막대 길이는 전체 표본의 청취 시간 구간별 공개 비율입니다. 5% 미만인 구간은 글자로 표시합니다.','Độ dài thanh biểu thị tỷ lệ công khai của từng khoảng thời lượng trên toàn mẫu. Khoảng dưới 5% chỉ hiển thị nhãn.','Bar lengths encode the released shares of listening-time bands in the full sample. Bands below 5% are labeled only.','条形长度表示全样本各聆听时长区间的公开比例。低于 5% 的区间仅用文字标注。','Баганын урт нь нийт түүврийн сонсох хугацааны бүлэг бүрийн нийтэлсэн хувь. 5%-аас бага бүлгийг бичгээр тэмдэглэнэ.'],
 waveScope:['전체 표본 · 청취 시간','Toàn mẫu · Thời lượng nghe','Full sample · Listening time','全样本 · 聆听时长','Нийт түүвэр · Сонсох хугацаа'],
 waveNoAge:['연령별 집계 미공개','Chưa công bố theo độ tuổi','Age-group data pending','年龄组数据尚未公开','Насны бүлгийн дүн нийтлэгдээгүй'],
 waveBandPlan:['0–1,440분 · 8개 구간 보기','0–1.440 phút · Xem 8 khoảng','0–1,440 minutes · View 8 bands','0–1,440 分钟 · 查看 8 个区间','0–1,440 минут · 8 бүлгийг харах'],
 waveBandPlanNote:['이 능선은 구간 배치를 보여 주는 예시입니다. 구간별 공개 비율은 아래 목록에 표시됩니다.','Các dãy núi minh họa cách bố trí tám khoảng. Danh sách bên dưới ghi tỷ lệ đã công bố cho từng khoảng.','These ridges illustrate the eight-band layout. The list below shows any released shares.','山脊用于展示八个区间的布局。已公开的比例见下方列表。','Эдгээр нуруу нь найман бүлгийн байрлалыг харуулна. Нийтэлсэн хувийг доорх жагсаалтаас харна.'],
 waveBandPending:['별도 공개 비율 없음','Chưa công bố tỷ lệ riêng','No separate share released','未单独公布比例','Тусдаа хувь нийтлээгүй'],
 flow:['장르마다 한 줄입니다. 점의 위치는 공통 0–100% 축에서 공개된 선택 비율을 나타냅니다.','Mỗi hàng là một thể loại. Vị trí chấm trên trục 0–100% thể hiện tỷ lệ lựa chọn đã công bố.','Each row is a genre. Dot position on the shared 0–100% axis encodes its released selection share.','每行代表一种音乐类型。圆点在共同的 0–100% 轴上表示已公开的选择比例。','Мөр бүр нэг хөгжмийн төрөл. 0–100%-ийн нэг тэнхлэг дээрх цэг нь нийтэлсэн сонголтын хувийг илэрхийлнэ.'],
 flowScale:['공개 선택 비율','Tỷ lệ lựa chọn công bố','Released selection share','公开选择比例','Нийтэлсэн сонголтын хувь'],
 flowPrecision:['막대 길이는 공개된 선택 비율입니다. 5% 미만은 수치 표시 없이 글자로 나타냅니다.','Độ dài thanh biểu thị tỷ lệ lựa chọn đã công bố. Mức dưới 5% chỉ có nhãn.','Bar lengths show released selection shares. Shares below 5% are shown as text.','条形长度表示已公开的选择比例。低于 5% 的比例仅用文字标注。','Баганын урт нь нийтэлсэн сонголтын хувийг харуулна. 5%-аас багыг бичгээр тэмдэглэнэ.'],
 flowBelow:['5% 미만은 글자로만 표시합니다.','Mức dưới 5% chỉ có nhãn.','Shares below 5% are shown as text.','低于 5% 的比例仅用文字标注。','5%-аас багыг бичгээр тэмдэглэнэ.'],
 flowOrderName:['이름순','Xếp theo tên thể loại','Sorted by genre name','按类型名称排序','Төрлийн нэрээр эрэмбэлсэн'],
 flowOrderShare:['선택 비율이 높은 순','Xếp theo tỷ lệ từ cao đến thấp','Sorted by share, highest first','按选择比例从高到低排序','Сонголтын хувиар ихээс бага руу эрэмбэлсэн'],
 chord:['색 띠는 공개 장르 비율을 표시합니다. 문화권별 연결은 공개되지 않았습니다.','Dải màu biểu thị tỷ lệ thể loại công khai. Chưa có liên kết theo nền văn hóa.','Colored ribbons encode released genre shares. Cultural links are not released.','彩带编码公开类型比例，文化连接尚未公开。','Өнгөт тууз төрлийн хувийг илэрхийлнэ. Соёлын холбоо нийтлээгүй.'],
 unknown:['5% 미만은 정확한 호나 폭을 표시하지 않습니다.','Nhóm < 5% chỉ có nhãn, không vẽ độ dài hoặc độ dày định lượng.','Below-5% groups have labels only, with no quantitative arc or width.','低于5%的组仅标注，不绘制定量弧长或带宽。','5%-аас бага бүлэгт зөвхөн шошго, тоон өргөн байхгүй.'],
};
const aw=k=>tr(artWords[k]);
function artDefs(svg){const d=add(svg,'defs',{});const g=add(d,'radialGradient',{id:'art-halo'});add(g,'stop',{offset:0,'stop-color':'#25385e','stop-opacity':.58});add(g,'stop',{offset:1,'stop-color':'#050914','stop-opacity':0});add(svg,'circle',{cx:260,cy:222,r:218,fill:'url(#art-halo)'});return d;}
function grad(d,id,c1,c2,vertical=false){const g=add(d,'linearGradient',{id,x1:'0%',y1:vertical?'100%':'0%',x2:vertical?'0%':'100%',y2:'0%'});add(g,'stop',{offset:'0%','stop-color':c1});add(g,'stop',{offset:'100%','stop-color':c2});return 'url(#'+id+')';}
function seedRand(n){const v=Math.sin(n*127.1+311.7)*43758.5453123;return v-Math.floor(v);}
function particleOrbit(svg,a){artDefs(svg);a.forEach((d,i)=>{const c=spectrum[i],r=60+i*(120/Math.max(1,a.length-1)),ang=-Math.PI/2+i*.23;add(svg,'circle',{cx:260,cy:222,r,stroke:c,'stroke-opacity':.24,'stroke-width':.8,fill:'none'});if(d.percent>0){const span=2*Math.PI*d.percent/100;const n=Math.ceil(d.percent*5);const end=ang+span;if(d.percent===100)add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-opacity':.65,'stroke-width':2});else add(svg,'path',{d:arc(r,ang,end),fill:'none',stroke:c,'stroke-opacity':.8,'stroke-width':2});for(let j=0;j<n;j++){const q=ang+(j+.5)/n*span,rr=r+(seedRand(i*2001+j)-.5)*15,[x,y]=polar(rr,q);add(svg,'circle',{cx:x,cy:y,r:.65+seedRand(j+222*i)*1.7,fill:c,opacity:.25+seedRand(j*5+11)*.65,class:j%8===0?'twinkle':'','aria-hidden':'true'});}}const [x,y]=polar(r,Math.PI/2);text(svg,x+7,y+5,`${i+1} · ${share(d.percent)}`,{'text-anchor':'start','font-size':11,fill:c});});text(svg,260,215,'STRESS',{'font-size':13,fill:'#aabbd6'});text(svg,260,241,'0–10',{'font-size':27,fill:'#dec79f'});}
// Shoulder points are decorative fractions of the distance and height on each
// side of the measured crest. They can flatten a slope without adding a peak.
const ridgeProfiles=[
 [[[.21,.04],[.46,.26],[.66,.35],[.80,.65],[.92,.93]],[[.13,.85],[.30,.51],[.48,.42],[.68,.15],[.89,.032]]],
 [[[.18,.025],[.40,.22],[.58,.38],[.72,.44],[.90,.90]],[[.13,.86],[.32,.50],[.49,.40],[.68,.17],[.89,.035]]],
 [[[.16,.022],[.38,.13],[.56,.41],[.72,.50],[.90,.91]],[[.13,.81],[.32,.40],[.49,.33],[.66,.26],[.87,.039]]],
 [[[.18,.028],[.39,.17],[.62,.31],[.77,.58],[.92,.93]],[[.15,.86],[.36,.48],[.54,.39],[.72,.14],[.89,.026]]],
];
const ridgeColors=[
 ['#6BBED5','#1686A6','#0D2839'],
 ['#92D9F5','#31ACDB','#102D46'],
 ['#AAC9DD','#597E9D','#102A3F'],
 ['#7BB8D3','#377FA3','#122B44'],
];
const warmRidge=['#FAB17C','#E26F39','#572920'];
const generationBinEdges=[0,31,61,121,241,481,721,1081,1441];
const generationDesignBands=generationBinEdges.slice(0,-1).map((from,i)=>({
  from,to:generationBinEdges[i+1]-1,designHeight:[28,35,37,32,29,33,25,21][i],
}));

function ridgeContour(left,right,x,y,height,index){
  const [rise,fall]=ridgeProfiles[index%ridgeProfiles.length];
  const points=[
    [left,y],
    ...rise.map(([distance,lift])=>[left+(x-left)*distance,y-height*lift]),
    [x,y-height],
    ...fall.map(([distance,lift])=>[x+(right-x)*distance,y-height*lift]),
    [right,y],
  ];
  const secants=points.slice(1).map(([px,py],i)=>(py-points[i][1])/(px-points[i][0]));
  // A shared harmonic tangent at each knot smooths the joins and prevents
  // overshoot. The crest and the two ends have horizontal tangents.
  const tangents=points.map((_,i)=>{
    const before=secants[i-1],after=secants[i];
    return before*after>0?2*before*after/(before+after):0;
  });
  let path=`M${left} ${y}`;
  for(let i=1;i<points.length;i++){
    const [ax,ay]=points[i-1],[bx,by]=points[i],third=(bx-ax)/3;
    path+=` C${ax+third} ${ay+tangents[i-1]*third} ${bx-third} ${by-tangents[i]*third} ${bx} ${by}`;
  }
  return path;
}

function ridgeGradient(defs,id,colors){
  const [highlight,body,base]=colors;
  const gradient=add(defs,'linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
  for(const [offset,color,opacity] of [
    [0,highlight,.69],[.19,body,.65],[.44,body,.43],[.76,base,.56],[1,base,.12],
  ])add(gradient,'stop',{offset,'stop-color':color,'stop-opacity':opacity});
  return 'url(#'+id+')';
}

function durationMark(band){
 return band.from===band.to?fmt(band.from):fmt(band.from)+'–'+fmt(band.to);
}

function generationBands(){
 return rows('minutes').map(band=>({...band,label:durationMark(band)+' '+tx('min')}));
}

function generationPlan(){
 const detail=el('details',undefined,'generation-plan');
 detail.open=new URLSearchParams(location.search).get('bands')==='detail';
 const list=el('ul',undefined,'generation-plan-ranges');
 list.id='generation-plan-ranges';
 detail.append(
   el('summary',aw('waveBandPlan')),
   el('p',t('designOnly'),'atlas-badge'),
   el('p',aw('waveBandPlanNote'),'story-note'),
   listeningWave(generationDesignBands,'planned'),
   list
 );
 return detail;
}

function updateGenerationPlan(){
 const list=$('generation-plan-ranges');
 if(!list)return;
 const released=generationBands();
 list.replaceChildren(...generationDesignBands.map(band=>{
   const value=released.find(item=>item.from===band.from&&item.to===band.to);
   const item=el('li');
   item.append(el('span',durationMark(band)+' '+tx('min')),
     el('strong',value?share(value.percent):aw('waveBandPending')));
   return item;
 }));
}

function listeningWave(bands,variant){
 const specimen=variant==='design'||variant==='planned';
 const dense=bands.length>4;
 const figure=el('div',undefined,'generation-landscape generation-'+variant);
 const svg=S('svg',{viewBox:'0 0 640 400',class:'generation-svg',role:'group','aria-label':aw('waveScope')});
 svg.classList.toggle('is-dense',dense);
 if(specimen){svg.removeAttribute('role');svg.removeAttribute('aria-label');svg.setAttribute('aria-hidden','true');}
 figure.append(svg);
 const plot={left:26,right:614,axis:353};
 const heights=bands.map(band=>specimen?band.designHeight:band.percent);
 const max=Math.max(...heights);
 const baselineSpacing=dense?184/(bands.length-1):{2:77,3:60,4:48}[bands.length];
 const finalBaseline=331;
 const centerSpacing=dense?455/(bands.length-1):{2:146,3:112,4:89}[bands.length];
 const ceiling=Math.max(20,Math.ceil(max/10)*10);
 const baselines=bands.map((_,i)=>finalBaseline-(bands.length-1-i)*baselineSpacing);
 const peakClearance=specimen?30:50;
 // All ridges use one scale. The uppermost usable height keeps every peak label in the frame.
 const scale=Math.min((dense?156:208)/ceiling,...heights.flatMap((height,i)=>
   height>0?[(baselines[i]-peakClearance)/height]:[]
 ));
 const warm=heights.filter(height=>height===max).length===1&&max>0;
 const points=bands.map((band,index)=>{
   const x=320+(index-(bands.length-1)/2)*centerSpacing;
   const y=baselines[index];
   const height=heights[index]*scale;
   const colors=warm&&heights[index]===max?warmRidge:ridgeColors[index%ridgeColors.length];
   return {band,x,y,top:y-height,height,colors};
 });
 const defs=add(svg,'defs',{});
 const backdrop=add(defs,'radialGradient',{id:'landscape-'+variant,cx:'69%',cy:'19%',r:'90%'});
 for(const [offset,color] of [[0,'#102B3C'],[.53,'#0B1725'],[1,'#080F1A']]){
   add(backdrop,'stop',{offset,'stop-color':color});
 }
 const grain=add(defs,'pattern',{id:'landscape-grain-'+variant,width:13,height:11,patternUnits:'userSpaceOnUse'});
 add(grain,'circle',{cx:2,cy:3,r:.55,fill:'#9CB3C8',opacity:.23});
 add(grain,'circle',{cx:8,cy:8,r:.4,fill:'#9CB3C8',opacity:.17});
 const grid=add(svg,'g',{'aria-hidden':'true'});
 add(grid,'rect',{width:640,height:400,rx:14,fill:`url(#landscape-${variant})`});
 add(grid,'rect',{x:plot.left,y:21,width:plot.right-plot.left,height:plot.axis-21,fill:`url(#landscape-grain-${variant})`,opacity:.42});
 for(const y of [55,93,131,169,207,245,283,321]){
   add(grid,'line',{x1:plot.left,x2:plot.right,y1:y,y2:y,class:'generation-gridline','stroke-dasharray':'2 5'});
 }
 for(const x of [44,113,182,251,320,389,458,527,596]){
   add(grid,'line',{x1:x,x2:x,y1:21,y2:plot.axis,class:'generation-gridline'});
 }
 const layers=add(svg,'g',{class:'generation-layers','aria-hidden':'true'});
 const axis=add(svg,'g',{'aria-hidden':'true'});
 add(axis,'line',{x1:plot.left,x2:plot.right,y1:plot.axis,y2:plot.axis,stroke:'#607D93'});
 if(!specimen){
   // The bracket shows a fixed share of each ridge's local baseline scale.
   const step=ceiling<=30?10:20, floor=plot.axis-17, top=floor-step*scale;
   add(axis,'path',{d:`M36 ${top} H43 V${floor} H36`,fill:'none',stroke:'#9CB3C8'});
   text(axis,49,top+5,step+'%',{class:'generation-scale','text-anchor':'start'});
   text(axis,49,floor+5,'0%',{class:'generation-scale','text-anchor':'start'});
 }
 const marks=add(svg,'g',{class:'generation-marks'});
 const shapes=[],controls=[];
 const tooltip=el('div',undefined,'generation-tooltip');
 tooltip.hidden=true;
 tooltip.setAttribute('role','status');
 let hovered=-1,focused=-1,pinned=-1;
 function updateSelection(){
   const selected=hovered>=0?hovered:focused>=0?focused:pinned;
   figure.classList.toggle('has-selection',selected>=0);
   shapes.forEach((shape,i)=>shape.classList.toggle('is-selected',i===selected));
   controls.forEach((control,i)=>{
     control.classList.toggle('is-selected',i===selected);
     control.setAttribute('aria-pressed',String(i===pinned));
   });
   tooltip.hidden=selected<0;
   if(selected<0)return;
   const {band}=points[selected];
   tooltip.replaceChildren(
      el('strong',band.label+' · '+share(band.percent)),
      el('span',aw('waveScope')+' · '+tx('sample')+' '+fmt(latest.sample))
   );
 }
 function toggleSelection(event,index){
   event.stopPropagation();
   pinned=pinned===index?-1:index;
   hovered=-1;
   focused=event.type==='keydown'&&pinned>=0?index:-1;
   updateSelection();
 }
 function interactive(node,index){
   node.classList.add('generation-target');
   node.addEventListener('pointerenter',event=>{
     if(event.pointerType!=='touch'){hovered=index;updateSelection();}
   });
   node.addEventListener('pointerleave',()=>{hovered=-1;updateSelection();});
   node.addEventListener('click',event=>toggleSelection(event,index));
 }
 points.forEach(({band,x,y,top,height,colors},index)=>{
   const gradient=ridgeGradient(defs,`ridge-${variant}-${index}`,colors);
   const layer=add(layers,'g',{class:'generation-layer'});
   shapes.push(layer);
   add(layer,'line',{x1:plot.left,x2:plot.right,y1:y,y2:y,stroke:colors[0],'stroke-opacity':.12});
   if(height){
     const contour=ridgeContour(plot.left,plot.right,x,y,height,index);
     const area=contour+` L${plot.left} ${y} Z`;
     const shape=add(layer,'path',{d:area,fill:gradient,class:'generation-fill'});
     const lightId=`ridge-light-${variant}-${index}`;
     const light=add(defs,'radialGradient',{
       id:lightId,gradientUnits:'userSpaceOnUse',cx:0,cy:0,r:1,
       gradientTransform:`translate(${x+26} ${top+height*.31}) scale(${78+height*.27} ${height*.74})`,
     });
     add(light,'stop',{offset:0,'stop-color':colors[0],'stop-opacity':.29});
     add(light,'stop',{offset:.44,'stop-color':colors[1],'stop-opacity':.18});
     add(light,'stop',{offset:1,'stop-color':colors[1],'stop-opacity':0});
     add(layer,'path',{d:area,fill:`url(#${lightId})`,'pointer-events':'none'});
     const rimId=`ridge-rim-${variant}-${index}`;
     const rim=add(defs,'linearGradient',{id:rimId,gradientUnits:'userSpaceOnUse',x1:plot.left,x2:plot.right});
     const crest=(x-plot.left)/(plot.right-plot.left);
     for(const [offset,opacity] of [[0,.12],[crest*.67,.53],[crest,.91],[crest+(1-crest)*.42,.55],[1,.11]]){
       add(rim,'stop',{offset,'stop-color':colors[0],'stop-opacity':opacity});
     }
     add(layer,'path',{d:contour,fill:'none',stroke:`url(#${rimId})`,class:'generation-crest'});
     if(!specimen)interactive(shape,index);
   }
   add(axis,'line',{x1:x,x2:x,y1:plot.axis,y2:plot.axis+6,stroke:'#9CB3C8'});
   const axisLabel=parent=>{
     if(band.from!==band.to&&(dense||band.to>=1000)){
       const tick=text(parent,x,plot.axis+21,'',{class:'generation-tick'});
       add(tick,'tspan',{x},fmt(band.from)+'–');
       add(tick,'tspan',{x,dy:17},fmt(band.to));
     }else text(parent,x,plot.axis+27,durationMark(band),{class:'generation-tick'});
   };
   if(variant==='planned')axisLabel(marks);
   if(specimen)return;
   const name=band.label+' · '+share(band.percent);
   const control=add(marks,'g',{role:'button',tabindex:0,'aria-label':name,'aria-pressed':'false'});
   controls.push(control);
   interactive(control,index);
   control.addEventListener('focus',()=>{focused=index;updateSelection();});
   control.addEventListener('blur',()=>{focused=-1;updateSelection();});
   control.addEventListener('keydown',event=>{
     if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleSelection(event,index);}
   });
   const targetHalf=Math.min(41,centerSpacing*.46);
   add(control,'rect',{x:x-targetHalf,y:top-40,width:2*targetHalf,height:69,fill:'transparent'});
   add(control,'rect',{x:x-targetHalf,y:plot.axis,width:2*targetHalf,height:44,fill:'transparent'});
   if(height)add(control,'circle',{cx:x,cy:top,r:3,fill:'#E3EDF5',stroke:colors[0],'stroke-width':1.1});
   text(control,x,top-12,share(band.percent),{class:'generation-share',fill:colors[0]});
   axisLabel(control);
 });
 if(specimen)return figure;
 figure.append(tooltip);
 svg.addEventListener('click',()=>{pinned=-1;focused=-1;hovered=-1;updateSelection();});
 figure.addEventListener('keydown',event=>{
   if(event.key==='Escape'){pinned=-1;focused=-1;hovered=-1;updateSelection();}
 });
 if(variant==='story'&&!reduced&&!motionPreference.matches&&'IntersectionObserver'in window){
   generationEntrance=new IntersectionObserver(entries=>{
     if(!entries.some(entry=>entry.isIntersecting))return;
     generationEntrance.disconnect();
     figure.classList.add('generation-reveal');
   },{threshold:.22});
   generationEntrance.observe(figure);
 }
 return figure;
}

function generationPrecision(bands){
 const chart=el('div',undefined,'generation-precision');
 chart.setAttribute('role','group');
 chart.setAttribute('aria-label',aw('waveScope'));
 for(const band of bands){
   const row=el('div',undefined,'generation-bar-row');
   row.append(el('span',band.label),el('strong',share(band.percent)));
   const track=el('progress',undefined,'generation-bar');
   track.max=100;
   track.value=band.percent;
   track.setAttribute('aria-hidden','true');
   if(!band.percent)track.classList.add('generation-bar-unquantified');
   row.append(track);
   chart.append(row);
 }
 const scale=el('div',undefined,'generation-bar-scale');
 for(const value of [0,25,50,75,100])scale.append(el('span',value+'%'));
 chart.append(scale);
 return chart;
}
function genrePulse(bands,specimen=false){
  if(!bands.length)return el('p',t('noData'),'genre-pulse-empty');
  const figure=el('figure',undefined,'genre-pulse');
  if(specimen)figure.setAttribute('aria-hidden','true');
  else figure.setAttribute('aria-label',aw('flowScale'));
  const plot=el('div',undefined,'genre-pulse-plot');
  if(!specimen&&bands.length>6){
    plot.tabIndex=0;
    plot.setAttribute('role','region');
    plot.setAttribute('aria-label',aw('flowScale'));
  }
  if(!specimen){
    const scale=el('div',undefined,'genre-pulse-scale');
    scale.setAttribute('aria-hidden','true');
    const ticks=el('div',undefined,'genre-pulse-ticks');
    for(const value of [0,25,50,75,100]){
      const tick=el('span',fmt(value)+'%');
      tick.style.left=value+'%';
      ticks.append(tick);
    }
    scale.append(el('span',aw('flowScale')),ticks);
    plot.append(scale);
  }
  const list=el('ol',undefined,'genre-pulse-list');
  list.setAttribute('role','list');
  for(const band of bands){
    const row=el('li',undefined,'genre-pulse-row');
    if(!specimen)row.dataset.genre=band.key;
    const meta=el('span',undefined,'genre-pulse-meta');
    meta.append(el('span',band.label));
    if(!specimen)meta.append(el('strong',share(band.percent)));
    const lane=el('span',undefined,'genre-pulse-lane');
    lane.setAttribute('aria-hidden','true');
    const position=specimen?band.position:band.percent;
    if(position>0){
      lane.style.setProperty('--pulse-color',band.color);
      lane.style.setProperty('--pulse-position',position+'%');
      lane.append(el('span',undefined,'genre-pulse-trail'),el('span',undefined,'genre-pulse-dot'));
    }
    row.append(meta,lane);
    list.append(row);
  }
  plot.append(list);
  figure.append(plot);
  return figure;
}

function orderFlowBands(bands,byShare){
  const names=new Intl.Collator(languages[L()]);
  return [...bands].sort((a,b)=>(byShare?b.percent-a.percent:0)||names.compare(a.label,b.label));
}

function renderStoryFlow(target,animate){
  const bands=rows('genres');
  const signature=JSON.stringify(bands);
  if(storyFlowChart?.signature!==signature||storyFlowChart.figure.parentNode!==target){
    const figure=genrePulse(orderFlowBands(bands,precision));
    figure.dataset.view=precision?'bars':'dots';
    target.replaceChildren(figure);
    storyFlowChart=bands.length?{signature,figure,precision}:undefined;
    return;
  }
  const {figure}=storyFlowChart;
  const list=figure.querySelector('.genre-pulse-list');
  const marks=Array.from(list.children);
  const allowMotion=!reduced&&!motionPreference.matches;
  if(storyFlowChart.precision===precision){
    if(!allowMotion)for(const mark of marks)mark.getAnimations?.().forEach(a=>a.cancel());
    return;
  }
  const prior=animate&&allowMotion&&typeof marks[0].animate==='function'
    ?new Map(marks.map(mark=>[mark.dataset.genre,mark.getBoundingClientRect().top]))
    :null;
  for(const mark of marks)mark.getAnimations?.().forEach(a=>a.cancel());
  const byGenre=new Map(marks.map(mark=>[mark.dataset.genre,mark]));
  list.append(...orderFlowBands(bands,precision).map(band=>byGenre.get(band.key)));
  figure.dataset.view=precision?'bars':'dots';
  storyFlowChart.precision=precision;
  if(!prior)return;
  // Animate each existing row from its last visual position to its new slot.
  const offsets=marks.map(mark=>prior.get(mark.dataset.genre)-mark.getBoundingClientRect().top);
  for(const [i,mark] of marks.entries()){
    const offset=offsets[i];
    if(Math.abs(offset)>0.5){
      mark.animate([{transform:`translateY(${offset}px)`},{transform:'translateY(0)'}],{
        duration:360,easing:'cubic-bezier(.2,.65,.3,1)',
      });
    }
  }
}
function culturalRing(svg,a){const defs=artDefs(svg);const left=-Math.PI/2,right=left+Math.PI;add(svg,'path',{d:arc(171,right,left+Math.PI*2),stroke:'#647995','stroke-dasharray':'4 7','stroke-opacity':.55,fill:'none','stroke-width':1.5});text(svg,140,222,t('culture'),{'font-size':13,fill:'#aabbd6'});text(svg,140,241,'—',{'font-size':20,fill:'#aabbd6'});const sector=Math.PI/a.length; a.forEach((d,i)=>{const angle=left+(i+.5)*sector,c=d.color,p=polar(171,angle),q=polar(198,angle),start=angle-sector*.42,end=angle+sector*.42;add(svg,'path',{d:arc(171,start,end),stroke:c,'stroke-opacity':.17,'stroke-width':10,fill:'none'});if(d.percent>0){const span=(end-start)*d.percent/100;add(svg,'path',{d:arc(171,angle-span/2,angle+span/2),stroke:c,'stroke-width':10,fill:'none'});const g=grad(defs,'chord-'+i,c,spectrum[(i+4)%spectrum.length]);const b1=polar(157,angle-span/2),b2=polar(157,angle+span/2);const w=d.percent*.22;add(svg,'path',{d:`M263 ${222-w/2} Q310 ${222-w/2} ${b1[0]} ${b1[1]} L${b2[0]} ${b2[1]} Q310 ${222+w/2} 263 ${222+w/2} Z`,fill:g,'fill-opacity':.65});}text(svg,q[0],q[1]+3,`${i+1}`,{'font-size':10,fill:c});});add(svg,'circle',{cx:260,cy:222,r:23,fill:'#0b1526',stroke:'#dec79f','stroke-opacity':.6});text(svg,260,226,'DNA',{'font-size':10,fill:'#dec79f'});text(svg,260,430,aw('noLinks'),{'font-size':11,fill:'#dec79f'});}

function draw(key){
 if(key==='generation'){
  const bands=generationBands();
  generationEntrance?.disconnect();
  if(!bands.length)return el('p',t('noData'),'generation-empty');
  return precision?generationPrecision(bands):listeningWave(bands,'story');
 }
 const source=key==='culture'?'genres':key;const a=['minutes','stress','genres'].includes(source)?rows(source):[];const svg=baseSvg(chapters[active][1]);const has=latest?.ready&&a.length;
 if(precision&&has){const h=Math.min(48,370/a.length);a.forEach((d,i)=>{const y=42+i*h; text(svg,15,y,d.label,{'text-anchor':'start','font-size':11});add(svg,'rect',{x:15,y:y+7,width:390,height:Math.max(8,h-22),rx:3,fill:'#25344d'});if(d.percent>0)add(svg,'rect',{x:15,y:y+7,width:390*d.percent/100,height:Math.max(8,h-22),rx:3,fill:d.color});text(svg,505,y+14,share(d.percent),{'text-anchor':'end','font-size':12,fill:d.color});});label(svg,210,437,'0% — 100%');return svg;}
 if(key==='genres'&&has){rings(svg);add(svg,'circle',{cx:260,cy:222,r:36,fill:'#14233a',stroke:'#dec79f'});text(svg,260,219,'MUSIC',{'font-size':12,fill:'#dec79f'});text(svg,260,235,'DNA',{'font-size':12,fill:'#dec79f'});a.forEach((d,i)=>{const ang=-Math.PI/2+i*2*Math.PI/a.length;const [x,y]=polar(a.length>8&&i%2?145:175,ang);add(svg,'line',{x1:260,y1:222,x2:x,y2:y,stroke:d.color,'stroke-opacity':.22});if(d.percent>0){const r=32*Math.sqrt(d.percent/100);add(svg,'circle',{cx:x,cy:y,r:r*1.9,fill:d.color,opacity:.08});add(svg,'circle',{cx:x,cy:y,r,fill:d.color,'fill-opacity':.77,stroke:d.color,'stroke-width':1});}else add(svg,'circle',{cx:x,cy:y,r:4,fill:'none',stroke:d.color,'stroke-dasharray':'2 2'});text(svg,x,y+3,String(i+1),{'font-size':10,fill:'#fff'});add(svg,'title',{},d.label+' '+share(d.percent));label(svg,x,Math.min(440,y+36),share(d.percent));});return svg;}
 if(key==='stress'&&has){particleOrbit(svg,a);return svg;}
 if(key==='minutes'&&has){rings(svg);for(const v of [25,50,75,100])label(svg,260,222-v*1.92+12,v+'%');a.forEach((d,i)=>{const ang=-Math.PI/2+(i+.5)*2*Math.PI/a.length;const [x,y]=polar(195,ang);add(svg,'line',{x1:260,y1:222,x2:x,y2:y,stroke:'#465b7d','stroke-opacity':.45});if(d.percent>0)add(svg,'path',{d:arc(d.percent*1.92,ang-.38,ang+.38),fill:'none',stroke:d.color,'stroke-width':9,'stroke-linecap':'round'});const [lx,ly]=polar(208,ang);text(svg,lx,ly,`${i+1} · ${share(d.percent)}`,{'font-size':11,fill:d.color});});text(svg,260,228,'MIN',{'font-size':11,fill:'#dec79f'});return svg;}
 if(key==='correlation'&&latest?.ready&&latest.correlation!==null){const r=latest.correlation;add(svg,'line',{x1:45,y1:230,x2:475,y2:230,stroke:'#677c9c','stroke-width':2});for(const v of [-1,-.5,0,.5,1]){const x=260+v*215;add(svg,'line',{x1:x,x2:x,y1:222,y2:239,stroke:'#677c9c'});label(svg,x,258,fmt(v,1));}const x=260+r*215;add(svg,'circle',{cx:x,cy:230,r:24,fill:'#8da6f5',opacity:.14});add(svg,'circle',{cx:x,cy:230,r:7,fill:'#dec79f'});text(svg,x,193,'ρ ≈ '+fmt(r,1),{'font-size':22,fill:'#dec79f'});return svg;}
 if(key==='fingerprint'){rings(svg);for(const [r,v,c,max] of [[115,minutes,'#8da6f5',1440],[160,stress,'#e5c36e',10]]){add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-opacity':.2,'stroke-width':14});if(v!==null)ringArc(svg,r,v/max*100,c,12);}text(svg,260,210,minutes===null?'—':fmt(minutes)+' '+tx('min'),{'font-size':20,fill:'#8da6f5'});text(svg,260,242,stress===null?'—':fmt(stress)+'/10',{'font-size':20,fill:'#e5c36e'});return svg;}
 // Approved marginals may be shown, never fabricated joint links.
 if(key==='culture'&&rows('genres').length){culturalRing(svg,rows('genres'));}
 else {rings(svg);text(svg,260,222,t('noData'),{'font-size':15,fill:'#dec79f'});}return svg;
}
function values(key){if(key==='flow')return orderFlowBands(rows('genres'),precision).map((r,i)=>[i+1+'. '+r.label,share(r.percent)]);if(key==='culture')key='genres';if(['generation','genres','minutes','stress'].includes(key))return (key==='generation'?generationBands():rows(key)).map((r,i)=>[`${i+1}. ${r.label}`,share(r.percent)]);if(key==='correlation'&&latest?.ready&&latest.correlation!==null)return [['Spearman ρ','≈ '+fmt(latest.correlation,1)]];if(key==='fingerprint')return [[t('yourTime'),minutes===null?'—':fmt(minutes)],[t('yourStress'),stress===null?'—':fmt(stress)]];return [];}
function renderVisual(animateFlow=false){const c=chapters[active],key=c[0];$('story-visual-title').textContent=c[1];const motionLocked=(key==='generation'||key==='flow')&&motionPreference.matches;
$('story-visual').dataset.motion=reduced||motionLocked?'off':'on';$('story-art').textContent=t('art');$('story-precision').textContent=t('precision');$('story-art').setAttribute('aria-pressed',String(!precision||!['minutes','stress','genres','generation','flow','culture'].includes(key)));$('story-precision').setAttribute('aria-pressed',String(precision&&['minutes','stress','genres','generation','flow','culture'].includes(key)));$('story-precision').disabled=!['minutes','stress','genres','generation','flow','culture'].includes(key);$('story-art').disabled=$('story-precision').disabled;$('story-motion').textContent=t('motion');$('story-motion').setAttribute('aria-pressed',String(reduced||motionLocked));$('story-motion').disabled=motionLocked;if(key==='flow')renderStoryFlow($('story-graphic'),animateFlow);else $('story-graphic').replaceChildren(draw(key));$('story-caption').textContent=key==='generation'?aw(precision?'wavePrecision':'wave')+' '+aw('waveNoAge')+'.':key==='flow'?aw(precision?'flowPrecision':'flow')+(precision?'':' '+aw('flowBelow'))+' '+aw(precision?'flowOrderShare':'flowOrderName')+'.':precision&&key==='culture'?aw('overall')+' · '+aw('noLinks')+'. '+aw('unknown'):key==='stress'?tr(c[4])+' '+aw('particles')+' '+aw('unknown'):key==='culture'?aw('chord')+' '+aw('unknown'):tr(c[4]);$('story-legend').replaceChildren(...values(key).map(v=>{const s=el('span',v[0]+' · ');s.append(el('b',v[1]));return s;}));$('story-table-title').textContent=t('table');const tb=$('story-values');tb.replaceChildren();const header=el('tr');header.append(el('th',t('label')),el('th',t('value')));tb.append(header);for(const v of values(key)){const r=el('tr');r.append(el('td',v[0]),el('td',v[1]));tb.append(r);}if(!values(key).length){const r=el('tr');const td=el('td',t('noData'));td.colSpan=2;r.append(td);tb.append(r);} }
function choose(i,scroll=false){if(i<0||i>=chapters.length)return;active=i;for(const [j,section] of [...document.querySelectorAll('.story-step')].entries()){if(i===j)section.setAttribute('aria-current','step');else section.removeAttribute('aria-current');}for(const [j,b] of [...$('story-nav').children].entries())b.setAttribute('aria-pressed',String(i===j));renderVisual();if(scroll){
  const key=chapters[i][0];
  // A direct jump lets the visible-section observer skip intervening chapters.
  $('chapter-'+key).scrollIntoView({behavior:reduced||key==='generation'||key==='flow'?'instant':'smooth',block:'start'});
}}
function rangeInput(kind,max,label,chapter){const wrap=el('div',undefined,'story-input');const id='input-'+kind+'-'+chapter;const l=el('label',label);l.htmlFor=id;const output=el('output',kind==='minutes'?(minutes===null?t('choose'):fmt(minutes)):(stress===null?t('choose'):fmt(stress)));const input=el('input');input.type='range';input.id=id;input.min='0';input.max=String(max);input.value=String(kind==='minutes'?(minutes??60):(stress??5));input.setAttribute('aria-label',label);const change=()=>{if(kind==='minutes')minutes=Number(input.value);else stress=Number(input.value);output.textContent=fmt(Number(input.value));document.querySelectorAll(`input[data-kind="${kind}"]`).forEach(n=>{n.value=input.value;n.nextElementSibling.textContent=output.textContent;});updateInsights();renderVisual();};input.addEventListener('input',change);input.addEventListener('change',change);input.dataset.kind=kind;wrap.append(l,input,output);return wrap;}
function updateInsights(){updateGenerationPlan();for(const c of chapters){const n=$('insight-'+c[0]);if(n)n.textContent=insight(c[0]);}const mine=$('my-band');if(mine){const b=rows('minutes').find(r=>minutes!==null&&minutes>=r.from&&minutes<=r.to);mine.textContent=minutes===null?t('choose'):b?t('yourBand')+': '+b.label+' · '+share(b.percent):t('noData');}}

function renderAtlas(){
 const root=$('live-atlas'),grid=$('live-atlas-grid'); if(!root||!grid)return;
 const entries=[['flow','genres',null,'flow'],['culture','genres',culturalRing,'chord'],['stress','stress',particleOrbit,'particles'],['generation','minutes',null,'wave']];
 const ready=entries.filter(([,source])=>rows(source).length);root.hidden=!ready.length;grid.replaceChildren();
 $('live-atlas-note').textContent=(failed?tx('stale')+' ':'')+tx('note');
 for(const [key,source,paint,method] of ready){
  const title=chapters.find(c=>c[0]===key)[1],card=el('article',undefined,'atlas-card');card.append(el('h3',title));
  const bands=key==='generation'?generationBands():rows(source);
  const graphic=key==='generation'?listeningWave(bands,'released'):key==='flow'?genrePulse(bands):baseSvg(title);
  if(paint)paint(graphic,bands);
  const ids=new Map();for(const n of graphic.querySelectorAll('[id]')){const old=n.id,newId='atlas-'+key+'-'+old;ids.set(old,newId);n.id=newId;}
  for(const n of graphic.querySelectorAll('*'))for(const attr of ['fill','stroke','filter','clip-path','mask']){const v=n.getAttribute(attr);if(v&&v.startsWith('url(#')){const id=v.slice(5,-1);if(ids.has(id))n.setAttribute(attr,'url(#'+ids.get(id)+')');}}
  const frame=el('div',undefined,'atlas-live');frame.append(graphic);card.append(frame,el('p',aw(method)+(key==='generation'?' '+aw('waveNoAge')+'.':''),'story-note'));
  const list=el('ul',undefined,'atlas-values');for(const d of bands)list.append(el('li',d.label+' · '+share(d.percent)));card.append(list);grid.append(card);
 }
}

function renderContent(){document.querySelectorAll('[data-story]').forEach(n=>n.textContent=t(n.dataset.story));$('story-source').textContent=tx('note')+' '+tx('percentNote')+' '+t('rounding');$('story-status').textContent=failed?tx(latest?'stale':'unavailable'):latest?tx(latest.ready?'note':'insufficient'):tx('loading');$('story-sample').textContent=latest?.ready?tx('sample')+' · '+fmt(latest.sample):'—';$('story-refresh').disabled=pending;updateInsights();renderVisual();renderAtlas();if($('story-runtime'))$('story-runtime').textContent='R20261207.2 · '+t('runtimeReady');}
function build(){observer?.disconnect();$('story-nav').replaceChildren();$('story-steps').replaceChildren();chapters.forEach((c,i)=>{const b=el('button',String(i+1).padStart(2,'0')+' · '+c[1],'story-btn');b.type='button';b.addEventListener('click',()=>choose(i,true));$('story-nav').append(b);const sec=el('section',undefined,'story-step');sec.id='chapter-'+c[0];sec.dataset.index=i;const card=el('div',undefined,'story-card');card.append(el('p',String(i+1).padStart(2,'0')+' / '+c[1],'story-kicker'),el('h2',tr(c[2])),el('p',tr(c[3])));if(c[0]==='minutes'||c[0]==='fingerprint'){card.append(rangeInput('minutes',1440,t('yourTime'),c[0]));if(c[0]==='fingerprint')card.append(rangeInput('stress',10,t('yourStress'),c[0]));else {const mine=el('p',t('choose'),'story-note');mine.id='my-band';card.append(mine);}card.append(el('p',t('local'),'story-note'));}const ins=el('div',undefined,'story-insight');const result=el('span',insight(c[0]));result.id='insight-'+c[0];ins.append(el('strong',t('insight')),result);card.append(ins,el('p',t('method')+' · '+(c[0]==='generation'?aw('wave'):c[0]==='flow'?aw('flow'):c[0]==='culture'?aw('chord'):c[0]==='stress'?tr(c[4])+' '+aw('particles'):tr(c[4])),'story-note'));if(c[0]==='generation')card.append(generationPlan());sec.append(card);$('story-steps').append(sec);});choose(active);renderContent();if('IntersectionObserver'in window){observer=new IntersectionObserver(entries=>{const candidates=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(candidates.length)choose(Number(candidates[0].target.dataset.index));},{rootMargin:'-40% 0px -35% 0px',threshold:0});document.querySelectorAll('.story-step').forEach(n=>observer.observe(n));}}
async function refresh(){if(pending||document.hidden)return;pending=true;lastAttempt=Date.now();$('story-refresh').disabled=true;const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const result=await fetchPublicSummary(c.signal,undefined,{minuteBandLimit:generationDesignBands.length});if(result.genres.some((v,i)=>result.genres.findIndex(x=>x.key===v.key)!==i))throw Error('duplicate genre');latest=result;failed=false;}catch{failed=true;}finally{clearTimeout(timer);pending=false;renderContent();}}
motionPreference.addEventListener?.('change',e=>{reduced=e.matches;renderVisual()});
$('story-art').addEventListener('click',()=>{precision=false;renderVisual(true)});$('story-precision').addEventListener('click',()=>{precision=true;renderVisual(true)});$('story-motion').addEventListener('click',()=>{reduced=!reduced;renderVisual()});$('story-refresh').addEventListener('click',refresh);$('language').addEventListener('change',build);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastAttempt>=300000)refresh()});document.querySelectorAll('[data-atlas-chapter]').forEach(a=>a.addEventListener('click',e=>{const index=chapters.findIndex(c=>c[0]===a.dataset.atlasChapter);if(index>=0){e.preventDefault();choose(index,true);}}));
const generationSpecimen=$('generation-specimen');
if(generationSpecimen){
  generationSpecimen.replaceChildren(listeningWave(generationDesignBands,'design'));
}
const flowSpecimen=$('flow-specimen');
if(flowSpecimen){
  const stops=[68,43,55,28];
  const hues=['#48afff','#37dfc6','#ff58b0','#ffb93f'];
  flowSpecimen.replaceChildren(genrePulse(stops.map((position,i)=>({
    label:String(i+1).padStart(2,'0'),position,color:hues[i],
  })),true));
}
build();
if(location.hash==='#chapter-generation'||location.hash==='#chapter-flow'){
  choose(chapters.findIndex(chapter=>'#chapter-'+chapter[0]===location.hash),true);
}
refresh();setInterval(refresh,300000);
