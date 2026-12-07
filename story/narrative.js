import {fetchPublicSummary} from '../assets/scripts/api/public-summary.js?v=duration-bands-20261208';
import {genres,translations} from '../assets/scripts/i18n/results.js';
// The public page never requests raw responses, private APIs or new cross-tabs.
const languages=['ko','vi','en','zh','mn'];
const W={

 title:['우리의 음악, 우리의 이야기','Âm nhạc của chúng ta, câu chuyện của chúng ta','Our music, our story','我们的音乐，我们的故事','Бидний хөгжим, бидний түүх'],
 lead:['음악은 일상에서 어떤 역할을 할까요? 공개된 설문 집계로 질문을 따라가며 발견해 보세요.','Âm nhạc có vai trò gì trong cuộc sống? Đi qua từng câu hỏi và khám phá dữ liệu khảo sát đã được công bố.','What role does music play in daily life? Follow the questions through the released survey aggregates.','音乐在日常生活中扮演什么角色？跟随问题探索已公开的问卷汇总。','Хөгжим өдөр тутам ямар үүрэгтэй вэ? Нийтэлсэн судалгааны дүнгээр асуулт бүрийг судлаарай.'],
 art:['예술 보기','Nghệ thuật','Artistic','艺术视图','Уран сайхны'],precision:["수치 비교","So sánh số liệu","Compare values","数值比较","Утга харьцуулах"],motion:['움직임 줄이기','Giảm chuyển động','Reduce motion','减少动态','Хөдөлгөөн багасгах'],refresh:['새로 고침','Làm mới','Refresh','刷新','Шинэчлэх'],table:['값과 읽는 방법','Số liệu và cách đọc','Values and encoding','数值与读法','Утга ба унших арга'],label:['항목','Nhóm','Group','分组','Бүлэг'],value:['공개 값','Giá trị công khai','Released value','公开数值','Нийтэлсэн утга'],insight:['발견','Phát hiện','Insight','发现','Нээлт'],method:['읽는 방법','Cách đọc','How to read','读法','Унших арга'],pending:['공개 승인된 교차 집계가 없습니다. 아래는 데이터가 아닌 구조 안내입니다.','Chưa có bảng chéo được duyệt công bố. Hình dưới chỉ giải thích cấu trúc, không phải kết quả.','No approved cross-tabulation is available. The diagram explains the structure, not results.','尚无获准公开的交叉统计。下图仅说明结构，不代表结果。','Нийтлэх зөвшөөрөлтэй хөндлөн хүснэгт алга. Зураг нь зөвхөн бүтцийг тайлбарлана.'],
 scope:["페이지 상단의 공개 분석 응답 수는 전체 공개 표본 크기입니다. 문항별 비율은 해당 문항의 유효 응답을 기준으로 합니다.","Con số trên là cỡ mẫu công khai chung. Tỷ lệ của từng câu dùng số phản hồi hợp lệ với câu đó.","The public response count is the overall published sample size. Each share uses valid answers to that question.","上方数字为公开样本总量。各题比例以该题有效回答为基准。","Дээрх нь нийтэлсэн нийт түүврийн хэмжээ. Хувийг тухайн асуултын хүчинтэй хариултаар тооцно."],
 rounding:["공개 비율은 5%p 단위로 반올림한 근삿값입니다. 개별 값의 합은 100%와 다를 수 있습니다.","Tỷ lệ công bố được làm tròn theo bước 5 điểm phần trăm. Tổng các giá trị có thể khác 100%.","Released shares are rounded to five percentage points. Their sum can differ from 100%.","公开比例按 5 个百分点四舍五入，合计可能与 100% 不同。","Нийтэлсэн хувийг 5 нэгжээр тоймлодог тул нийлбэр 100%-аас зөрж болно."],
 interpretation:["공개 집계의 해석 범위","Phạm vi diễn giải","How far the results apply","公开结果的解读范围","Нийтэлсэн дүнг тайлбарлах хүрээ"],
 limits:["이 설문은 참여자가 지난 7일을 돌아보고 직접 응답한 자료입니다. 결과는 참여한 표본을 설명합니다. 모집단 전체의 비율이나 음악이 스트레스를 바꾼 효과를 추정할 근거는 제공하지 않습니다.","Khảo sát dùng câu trả lời tự báo cáo về 7 ngày qua. Kết quả mô tả mẫu đã tham gia. Chúng không đủ để ước lượng tỷ lệ cho toàn dân hay tác động của âm nhạc lên căng thẳng.","Participants reported their own experience over the past seven days. Results describe the respondents. The design does not estimate population shares or the effect of music on stress.","问卷记录受访者对过去七天的自我报告。结果描述参与样本，无法估计总体比例或音乐对压力的作用。","Оролцогчид сүүлийн долоо хоногийн туршлагаа өөрсдөө мэдээлсэн. Дүн нь оролцсон түүврийг дүрсэлнэ. Нийт хүн амын хувь болон хөгжим стрессийг өөрчилсөн эсэхийг үнэлэх үндэс болохгүй."],
 selection:["나의 시간 구간","Khoảng thời lượng của bạn","Your listening band","你的时长区间","Таны сонсох хугацааны бүлэг"],
 inputValues:["나의 입력","Giá trị bạn chọn","Your inputs","你的输入","Таны оруулсан утга"],
 publicMeasureMissing:["이 항목에 공개된 값이 없습니다.","Chưa có giá trị công bố cho mục này.","No value has been released for this measure.","该指标尚无公开数值。","Энэ үзүүлэлтийн утга нийтлэгдээгүй."],
 corrBound:["0에 가까운 값은 뚜렷한 순위 관계를 보여 주지 않습니다.","Giá trị gần 0 cho thấy mối liên hệ theo thứ hạng không rõ ràng trong dữ liệu công bố.","A value near zero shows little ordering agreement in the published statistic.","接近 0 的数值表示公开统计中的秩次关系不明显。","Тэгтэй ойролцоо утга нь нийтэлсэн статистикт эрэмбийн холбоо тодорхой бус байгааг харуулна."],
 genreScope:["스트레스를 느낄 때 가장 많이 들은 장르를 답한 응답이 분모입니다. 설문 버전에 따라 일부 선택지가 달랐습니다.","Mẫu số gồm các phản hồi có câu trả lời về thể loại nghe nhiều nhất khi căng thẳng. Một số lựa chọn khác nhau giữa các phiên bản khảo sát.","The denominator is responses that named the genre they listened to most when stressed. Some options differed across survey versions.","分母为回答了压力时最常听音乐类型的记录。不同问卷版本的部分选项有所不同。","Хуваарийн суурь нь стресстэй үед хамгийн их сонссон төрлөө нэрлэсэн хариулт. Асуулгын хувилбар бүрийн зарим сонголт ялгаатай."],
 flowGap:["공개 비율의 차이","Chênh lệch giữa các tỷ lệ công bố","Difference between released shares","公开比例的差值","Нийтэлсэн хувийн зөрүү"],
 flowGapUnit:["%p"," điểm phần trăm"," percentage points"," 个百分点"," хувийн нэгж"],
 flowNeedTwo:["수치로 표시된 개별 장르 비율이 두 개 이상 필요합니다.","Cần ít nhất hai tỷ lệ của thể loại riêng được công bố dưới dạng số để so sánh.","At least two numeric shares for individual genres are needed to compare the gap.","至少需要两个单独公开的类型比例才能比较差值。","Зөрүүг харьцуулахад тусад нь нийтэлсэн хоёр төрлийн хувь шаардлагатай."],
 flowApproxGap:["반올림된 공개 비율을 뺀 값입니다.","Chênh lệch được tính từ hai tỷ lệ đã làm tròn.","The gap is calculated from the rounded published shares.","差值以两个已取整的比例计算。","Зөрүүг тоймлосон нийтэлсэн хувиас тооцов."],
 flowExcludesPooled:["소규모 장르 묶음은 개별 장르 비교에서 제외했습니다.","Nhóm gộp được tách khỏi so sánh giữa các thể loại riêng.","The pooled group is excluded from this individual-genre comparison.","单一类型比较排除了合并组。","Тусдаа төрлийг харьцуулахдаа нэгтгэсэн бүлгийг хассан."],

 noData:['공개 값 없음','Chưa có giá trị công khai','No released values','无公开数值','Нийтэлсэн утга алга'],local:['입력값은 이 페이지의 메모리에만 남으며 전송·저장되지 않습니다. 설문 응답에 포함되지 않습니다.','Lựa chọn chỉ tồn tại trong bộ nhớ trang này, không gửi hay lưu và không được tính vào khảo sát.','Your choices stay in this page’s memory, are not sent or stored, and do not enter the survey.','选择仅保留在此页内存中，不发送、不保存，也不计入调查。','Таны сонголт зөвхөн энэ хуудсын санах ойд үлдэж, илгээгдэхгүй, хадгалагдахгүй, судалгаанд орохгүй.'],
 yourTime:["나의 하루 평균 청취 시간 (분)","Thời lượng nghe trung bình của bạn (phút/ngày)","Your daily average listening (min/day)","你的日均听歌时长（分钟）","Таны өдөрт дундаж сонсох хугацаа (мин)"],yourStress:['나의 스트레스 (0–10)','Điểm stress của bạn (0–10)','Your stress (0–10)','你的压力（0–10）','Таны стресс (0–10)'],choose:['선택해 보세요','Hãy chọn','Make a choice','请选择','Сонгоно уу'],you:['나의 선택','Lựa chọn của bạn','Your choice','你的选择','Таны сонголт'],notClinical:['임상 진단이나 치료 효과가 아닙니다.','Không phải chẩn đoán hay hiệu quả điều trị.','Not a diagnosis or treatment effect.','并非诊断或治疗效果。','Онош эсвэл эмчилгээний үр дүн биш.'],
 explore:['음악 우주 탐색','Khám phá vũ trụ âm nhạc','Explore the music universe','探索音乐宇宙','Хөгжмийн ертөнцийг судлах'],
 biggest:['공개된 비율 중 가장 큰 값: ','Tỷ lệ công khai lớn nhất: ','Largest released share: ','最大公开比例：','Хамгийн их нийтэлсэн хувь: '],tie:['반올림 후 공동 최대값입니다.','Đồng hạng sau khi làm tròn.','Tied after rounding.','取整后并列最大。','Тоймлосны дараа тэнцүү.'],
 pooledNote:['통합 항목은 여러 장르를 포함합니다.','Nhóm gộp gồm nhiều thể loại.','Pooled categories contain multiple genres.','合并组包含多种类型。','Нэгтгэсэн бүлэг хэд хэдэн төрлийг агуулна.'],
 age:['연령 그룹','Nhóm tuổi','Age groups','年龄组','Насны бүлэг'],purpose:['청취 목적','Mục đích nghe','Listening purpose','聆听目的','Сонсох зорилго'],emotion:['감정','Cảm xúc','Emotion','情绪','Сэтгэл хөдлөл'],awaiting:['공개 집계 대기','Chờ dữ liệu được duyệt','Awaiting released data','等待公开统计','Нийтлэх дүнг хүлээж байна'],
 personalNote:['두 고리의 호 길이는 직접 입력한 시간과 스트레스의 비율입니다. 성격 검사가 아닙니다.','Độ dài cung trên hai vòng thể hiện tỷ lệ thời lượng và stress bạn tự nhập. Không phải trắc nghiệm tính cách.','The two arcs encode your entered time and stress relative to their scales. Not a personality test.','两条圆弧表示你输入的时间与压力相对各自量程的比例，并非性格测试。','Хоёр нум нь таны оруулсан хугацаа ба стрессийн хэмжээсийн хувийг дүрсэлнэ. Зан чанарын тест биш.'],
 ref:['참고: The Pudding의 참여형 이야기와 The Rhythm of Food의 원형 표현에서 영감을 받았습니다.','Tham khảo: cách kể chuyện tương tác của The Pudding và cách biểu diễn tròn của The Rhythm of Food.','Inspired by The Pudding’s participatory stories and the radial design of The Rhythm of Food.','参考 The Pudding 的参与式故事与 The Rhythm of Food 的径向设计。','The Pudding-ийн оролцоот өгүүлэмж ба The Rhythm of Food-ийн дугуй дүрслэлээс санаа авав.']};
const chapters=[
 ['minutes','Rhythm of Listening',["지난 7일간 하루 평균 얼마나 음악을 들었나요?","Trong 7 ngày qua, bạn nghe nhạc trung bình bao nhiêu phút mỗi ngày?","Over the past seven days, how many minutes did you listen per day on average?","过去七天，你平均每天听了多少分钟音乐？","Сүүлийн долоо хоногт өдөрт дунджаар хэдэн минут хөгжим сонссон бэ?"],["음악을 듣지 않은 날도 포함해 하루 평균을 선택하세요. 공개 분포에서 해당 시간 구간이 강조됩니다.","Chọn số phút nghe trung bình mỗi ngày, tính cả ngày không nghe. Biểu đồ sẽ làm nổi bật khoảng tương ứng.","Choose your daily average, including days without listening. The chart highlights the matching released band.","请选择每日平均时长，包含未听音乐的日子。图表会突出显示对应的公开区间。","Сонсоогүй өдрүүдийг оруулан өдрийн дунджийг сонгоно уу. Графикт тохирох нийтэлсэн бүлгийг тодруулна."],['각 부채꼴의 각도는 시간 그룹, 호의 반지름은 공개 비율입니다. 시간 순환을 뜻하지 않습니다.','Mỗi hướng là một khoảng thời lượng; bán kính cung biểu thị tỷ lệ. Không phải chu kỳ thời gian.','Angles identify duration bands; arc radii encode released shares, not time cycles.','方向区分时长组，弧的半径表示比例，并非时间周期。','Өнцөг нь хугацааны бүлэг, нумын радиус нь хувийг илтгэнэ. Цагийн мөчлөг биш.']],
 ['stress','Stress Orbit',["지난 7일의 스트레스 점수는 어느 구간에 모였을까요?","Điểm căng thẳng trong 7 ngày qua tập trung ở khoảng nào?","Which band contains the largest share of stress ratings for the past seven days?","过去七天的压力评分集中在哪个区间？","Сүүлийн долоо хоногийн стрессийн оноо аль бүлэгт хамгийн их төвлөрсөн бэ?"],['지난 7일의 자기 보고 스트레스 분포를 살펴봅니다.','Quan sát phân bố stress tự báo cáo trong bảy ngày qua.','Explore self-reported stress over the past seven days.','观察过去七天的自报压力分布。','Сүүлийн долоо хоногийн өөрийн үнэлсэн стрессийн тархалтыг харна.'],['고리마다 하나의 점수 구간입니다. 색과 반지름은 구간을 구분하고, 채워진 호의 비율은 공개 비율입니다.','Mỗi quỹ đạo là một khoảng điểm. Màu và bán kính phân biệt nhóm; phần cung được tô biểu thị tỷ lệ.','Each orbit is a score band. Color and radius identify bands; the filled fraction of each ring encodes the share.','每条轨道代表一个评分区间；颜色和半径区分组别，填充弧比例表示占比。','Тойрог бүр нэг онооны бүлэг; өнгө ба радиус бүлгийг ялгаж, дүүрсэн нум хувь хэмжээг илтгэнэ.']],
 ['genres','Genre Constellation',['스트레스를 받을 때 어떤 음악을 찾나요?','Khi căng thẳng, chúng ta tìm đến âm nhạc nào?','What music do we turn to when stressed?','压力下我们会选择什么音乐？','Стресстэй үед бид ямар хөгжим сонгодог вэ?'],['선택한 장르의 공개 비율을 별자리로 비교합니다.','So sánh tỷ lệ lựa chọn thể loại qua chòm sao âm nhạc.','Compare released genre shares in a musical constellation.','在音乐星座中比较已公开的类型选择比例。','Хөгжмийн оддын зургаар нийтэлсэн төрлийн хувийг харьцуулна.'],['별의 중심 원 면적은 공개 비율에 비례합니다. 위치와 연결선은 배치 구조일 뿐 상관이 아닙니다.','Diện tích lõi sao tỷ lệ với tỷ lệ công khai. Vị trí và đường nối chỉ là cấu trúc bố trí, không phải tương quan.','Star-core area is proportional to the released share. Positions and links are layout, not correlations.','星核面积与公开比例成正比；位置及连线仅为布局，不代表相关性。','Одны төвийн талбай нь хувьтай пропорциональ. Байрлал ба шугам нь зохиомж, корреляц биш.']],
 ['correlation','Resonance',["음악 청취 시간과 스트레스 점수는 어떤 관련이 있을까요?","Thời lượng nghe nhạc và điểm căng thẳng liên hệ thế nào?","How are listening time and stress scores associated?","听音乐的时长与压力评分有何关联？","Хөгжим сонсох хугацаа стрессийн оноотой хэрхэн холбоотой вэ?"],["두 문항에 모두 답한 응답에서 하루 평균 청취 시간과 스트레스 점수의 순위가 함께 움직이는지 살펴봅니다.","Xem thứ hạng của thời lượng nghe trung bình và điểm căng thẳng trong các phản hồi có đủ cả hai câu trả lời.","Compare the ranks of average daily listening time and stress scores among responses with both answers.","在同时回答两题的记录中，比较每日平均听歌时长与压力评分的秩次关系。","Хоёр асуултад хоёуланд нь хариулсан хүмүүсийн өдөр тутмын дундаж сонсох хугацаа ба стрессийн онооны эрэмбийг харьцуулна."],["−1부터 +1까지의 축에 공개된 Spearman ρ를 표시합니다. 분석에 사용된 응답 쌍의 수와 신뢰구간은 공개 API에 없습니다.","Trục từ −1 đến +1 hiển thị ρ Spearman đã công bố. API không cung cấp số cặp dùng trong phân tích hay khoảng tin cậy.","The −1 to +1 axis shows released Spearman ρ. The API gives neither the number of pairs used nor a confidence interval.","−1 至 +1 的轴显示公开的 Spearman ρ。API 未提供参与计算的配对数或置信区间。","−1-ээс +1 хүртэлх тэнхлэг нийтэлсэн Spearman ρ-г харуулна. API-д ашигласан хосын тоо ба итгэлцлийн интервал байхгүй."]],
 ['generation','Listening Waves',
  ['어느 청취 시간 구간의 비율이 가장 높을까요?','Khoảng thời lượng nghe nhạc nào phổ biến nhất?','Which daily listening-time band is most common?','每天听音乐的哪个时长区间最常见？','Өдөрт хөгжим сонсох аль хугацааны бүлэг хамгийн түгээмэл вэ?'],
  ["지난 7일간 하루 평균 청취 시간을 0–1,440분의 8개 구간으로 나눠 봅니다. 구간별 수치는 공개 API가 해당 구간의 비율을 제공할 때 반영됩니다.","Xem thời lượng nghe trung bình mỗi ngày trong 7 ngày qua theo 8 khoảng từ 0 đến 1.440 phút. Mỗi khoảng cập nhật khi API công bố tỷ lệ tương ứng.","Explore average daily listening over the past seven days across eight bands from 0 to 1,440 minutes. Each band updates when the API publishes a matching share.","查看过去七天的每日平均听歌时长，分为 0–1,440 分钟的八个区间。API 公布对应区间比例后，图表会更新。","Сүүлийн долоо хоногийн өдөр тутмын дундаж сонсох хугацааг 0–1,440 минутын найман бүлгээр харна. API бүлгийн хувийг нийтлэхэд шинэчилнэ."],
 ],
 ['fingerprint','Music Fingerprint',['나의 음악 지문은 어떤 모습일까요?','Dấu vân tay âm nhạc của bạn trông như thế nào?','What does your listening fingerprint look like?','你的聆听指纹是什么样子？','Таны сонсох хээ ямар харагдах вэ?'],['나만의 시간과 점수를 입력하면 두 개의 고리가 변합니다. 다른 참가자의 개인정보는 사용하지 않습니다.','Nhập thời lượng và stress để tạo hai vòng riêng của bạn. Không sử dụng hồ sơ của người tham gia khác.','Enter your own time and stress to shape two rings. No other participant’s profile is used.','输入自己的时长与压力生成两个圆环，不使用其他参与者的个人资料。','Өөрийн хугацаа, стрессийг оруулаад хоёр цагираг үүсгэ. Бусдын хувийн мэдээлэл ашиглахгүй.'],W.personalNote],
 ['flow','Genre Pulse',["자주 선택된 두 장르의 비율은 얼마나 차이 날까요?","Tỷ lệ của hai thể loại được chọn nhiều nhất chênh nhau bao nhiêu?","How far apart are the two most selected published genres?","选择率最高的两个公开音乐类型相差多少？","Хамгийн их сонгогдсон, тусдаа нийтэлсэн хоёр төрлийн хувь хэр зөрүүтэй вэ?"],["3장과 같은 공개 장르 비율을 공통 0–100% 축에서 비교합니다. 비율순 보기에서 높은 항목을 먼저 볼 수 있습니다.","So sánh cùng tỷ lệ thể loại ở chương 3 trên trục chung 0–100%. Chọn chế độ so sánh để xếp theo tỷ lệ.","Compare the same released genre shares as chapter 3 on a common 0–100% scale. The comparison view orders them by share.","在共同的 0–100% 轴上比较与第 3 章相同的公开类型比例。比较视图按比例排序。","3-р бүлгийн нийтэлсэн төрлүүдийг 0–100%-ийн нэг тэнхлэг дээр харьцуулна. Харьцуулах горимд хувиар эрэмбэлнэ."]],
 ['culture','Cultural Resonance',
  ['응답자의 문화적 배경·출신 국가에 따라 선택한 장르가 다를까요?','Lựa chọn thể loại nhạc có khác nhau theo nền tảng văn hóa hoặc quốc gia xuất thân?','Do genre choices differ by reported cultural background or country of origin?','按自报的文化背景或来源国家分组，音乐类型选择有差异吗？','Өөрийн мэдээлсэн соёлын орчин эсвэл гарал үүслийн улсаар хөгжмийн төрлийн сонголт ялгаатай юу?'],
  ['설문은 “어느 문화권에 속해 있거나 어느 나라 출신입니까?”라고 한 문항으로 묻습니다.','Khảo sát hỏi chung trong một câu: “Bạn thuộc nền văn hóa nào hoặc bạn đến từ quốc gia nào?”','The survey asks one question: “What is your cultural background or country of origin?”','问卷用同一道题询问：“您的文化背景是什么，或您来自哪个国家？”','Судалгаанд нэг асуулт тавьдаг: “Та ямар соёлын бүлэгт харьяалагддаг вэ, эсвэл аль улсаас гаралтай вэ?”'],
 ],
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
function rows(key){
 if(!latest?.ready)return [];
 return (latest[key]||[]).map((value,index)=>({
   ...value,
   label:key==='genres'
     ?tr(genres[value.key])
     :durationMark(value)+' '+tx(key==='minutes'?'min':'point'),
   color:key==='stress'?spectrum[index]
     :key==='genres'?(genreColor[value.key]||color[index%color.length])
     :color[index%color.length],
 }));
}
function includesMinute(band){
 return minutes!==null&&band.from<=minutes&&minutes<=band.to;
}
function genreGap(bands){
 const individual=bands.filter(band=>band.key!=='pooled'&&band.key!=='other'&&band.percent>0)
   .sort((a,b)=>b.percent-a.percent);
 if(individual.length<2)return t('flowNeedTwo');
 const [first,second]=individual;
 const gap=first.percent-second.percent;
 const prefix=gap===0
   ?individual.filter(band=>band.percent===first.percent).map(band=>band.label).join(' / ')+' · '+t('tie')
   :first.label+' ('+share(first.percent)+') / '+second.label+' ('+share(second.percent)+').';
 return prefix+' '+t('flowGap')+' ≈ '+fmt(gap)+t('flowGapUnit')+'. '+t('flowApproxGap')
   +(bands.some(band=>band.key==='pooled')?' '+t('flowExcludesPooled'):'');
}
function insight(key){
 if(key==='culture')return aw('cultureFinding');
 if(key==='fingerprint'){
   const duration=minutes===null?'—':fmt(minutes)+' '+tx('min');
   const rating=stress===null?'—':fmt(stress)+'/10';
   return t('yourTime')+' · '+duration+' / '+t('yourStress')+' · '+rating;
 }
 if(key==='minutes'&&minutes===null)return t('choose');
 if(!latest)return tx(failed?'unavailable':'loading');
 if(!latest.ready)return tx('insufficient');
 if(key==='correlation'){
   const rho=latest.correlation;
   if(rho===null)return t('publicMeasureMissing');
   return 'ρ ≈ '+fmt(rho,1)+'. '+(Math.abs(rho)<=.1?t('corrBound')+' ':'')+tx('assocNote');
 }
 const bands=rows(key==='generation'?'minutes':key==='flow'?'genres':key);
 if(!bands.length)return t('publicMeasureMissing');
 if(key==='flow')return genreGap(bands);
 if(key==='minutes'){
   const band=bands.find(includesMinute);
   return band?band.label+' · '+share(band.percent):t('publicMeasureMissing');
 }
 const max=Math.max(...bands.map(band=>band.percent));
 if(max===0)return t('rounding');
 const names=bands.filter(band=>band.percent===max).map(band=>band.label);
 return t('biggest')+names.join(' / ')+' · '+share(max)+'.'
   +(names.length>1?' '+t('tie'):'')
   +(key==='genres'&&bands.some(band=>band.key==='pooled')?' '+t('pooledNote'):'');
}
function rings(svg){for(const r of [48,96,144,192])add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:'#324561','stroke-dasharray':'3 6','stroke-width':.8});}
function stars(svg){for(let i=0;i<95;i++)add(svg,'circle',{cx:(i*137.51+21)%520,cy:(i*83.91+10)%440,r:i%17===0?1.1:.55,fill:'#ccdfff',opacity:.14+(i%5)*.04,class:'twinkle'});}
function label(svg,x,y,s){text(svg,x,y,s,{'font-size':11,fill:'#aabbd6'});}
function baseSvg(title){const svg=S('svg',{viewBox:'0 0 520 450',role:'img','aria-label':title});add(svg,'title',{},title);stars(svg);return svg;}
function ringArc(svg,r,p,c,width=10){if(p<=0)return;if(p>=100)add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-width':width});else add(svg,'path',{d:arc(r,-Math.PI/2,-Math.PI/2+2*Math.PI*p/100),fill:'none',stroke:c,'stroke-width':width});}

const spectrum=['#ff952e','#ef47d3','#36dfff','#8d79ff','#76ed9f','#ff587e','#fbe477','#4da9ff','#dc8dff','#64e9ce','#ffb5a2','#b3d7ff','#a5b4c7'];
const artWords={
 cultureDimension:['문화적 배경·출신 국가','Nền tảng văn hóa / quốc gia xuất thân','Cultural background / country of origin','文化背景／来源国家','Соёлын орчин / гарал үүслийн улс'],
 cultureGenre:['음악 장르','Thể loại nhạc','Music genre','音乐类型','Хөгжмийн төрөл'],
 culturePending:['교차 집계 미공개','Chưa công bố bảng chéo','Cross-tabulation pending release','交叉汇总尚未公开','Хөндлөн нэгтгэл хараахан нийтлэгдээгүй'],
 cultureOptionsLabel:['설문 선택지','Lựa chọn trong bảng hỏi','Survey response options','问卷选项','Судалгааны хариултын сонголтууд'],
 cultureOptions:["베트남, 한국, 중국, 몽골, 미얀마, 네팔, 기타, 응답하지 않음", "Việt Nam, Hàn Quốc, Trung Quốc, Mông Cổ, Myanmar, Nepal, Khác, Không trả lời", "Vietnam, South Korea, China, Mongolia, Myanmar, Nepal, Other, Prefer not to answer", "越南, 韩国, 中国, 蒙古国, 缅甸, 尼泊尔, 其他, 不回答", "Вьетнам, Өмнөд Солонгос, Хятад, Монгол, Мьянмар, Балба, Бусад, Хариулахгүй"],
 cultureFinding:['현재 공개된 장르 비율은 전체 표본 기준입니다. 문화적 배경·출신 국가별 장르 선택을 비교하려면 두 응답을 함께 집계한 표가 필요합니다.','Dữ liệu công khai hiện cung cấp tỷ lệ thể loại của toàn mẫu. Để so sánh giữa các nhóm văn hóa hoặc quốc gia xuất thân, cần bảng tổng hợp chéo hai câu trả lời.','The public data reports genre shares for the whole sample. Comparing groups requires a table crossing the two survey answers.','目前的公开数据提供全样本的类型比例。比较文化背景或来源国家分组，需要将两道题的答案交叉汇总。','Нийтийн өгөгдөл нийт түүврийн хөгжмийн төрлийн хувийг өгдөг. Бүлгүүдийг харьцуулахад хоёр асуултын хариултыг хамтад нь нэгтгэсэн хүснэгт хэрэгтэй.'],
 cultureMethod:['이 문항의 응답 범주는 응답자가 스스로 선택한 문화적 배경 또는 출신 국가입니다. 국적은 별도로 확인하지 않습니다.','Các nhóm là nền tảng văn hóa hoặc quốc gia xuất thân do người tham gia tự chọn. Khảo sát không xác minh quốc tịch.','Groups come from self-reported cultural background or country of origin. The survey does not verify nationality.','这些分组来自受访者自选的文化背景或来源国家。问卷不核实国籍。','Бүлгийг оролцогч өөрөө сонгосон соёлын орчин эсвэл гарал үүслийн улс тодорхойлно. Иргэншлийг баталгаажуулахгүй.'],
 wave:['각 능선은 전체 표본의 청취 시간 구간입니다. 기준선부터 정상까지의 높이가 공개 비율입니다. 너비와 면적에는 수치 의미가 없습니다.','Mỗi dãy núi là một khoảng thời lượng nghe của toàn mẫu. Độ cao từ đường cơ sở đến đỉnh biểu thị tỷ lệ công khai. Độ rộng và diện tích chỉ dùng để tạo hình.','Each ridge represents a listening-time band in the full sample. Height above its own baseline encodes the released share. Width and area are decorative.','每条山脊代表全样本的一个聆听时长区间。从基线到顶点的高度表示公开比例，宽度与面积仅用于造型。','Нуруу бүр нийт түүврийн сонсох хугацааны нэг бүлгийг дүрсэлнэ. Сууриас оргил хүртэлх өндөр нь нийтэлсэн хувь. Өргөн ба талбай нь чимэглэл.'],
 wavePrecision:['막대 길이는 전체 표본의 청취 시간 구간별 공개 비율입니다. 5% 미만인 구간은 글자로 표시합니다.','Độ dài thanh biểu thị tỷ lệ công khai của từng khoảng thời lượng trên toàn mẫu. Khoảng dưới 5% chỉ hiển thị nhãn.','Bar lengths encode the released shares of listening-time bands in the full sample. Bands below 5% are labeled only.','条形长度表示全样本各聆听时长区间的公开比例。低于 5% 的区间仅用文字标注。','Баганын урт нь нийт түүврийн сонсох хугацааны бүлэг бүрийн нийтэлсэн хувь. 5%-аас бага бүлгийг бичгээр тэмдэглэнэ.'],
 bars:["막대 길이는 해당 구간 또는 장르의 공개 비율을 나타냅니다. 모든 막대는 0–100%의 같은 척도를 씁니다.","Độ dài thanh thể hiện tỷ lệ của từng khoảng hoặc thể loại trên cùng thang 0–100%.","Bar lengths encode the released share for each band or genre on a common 0–100% scale.","条形长度表示各区间或类型的公开比例，统一使用 0–100% 的刻度。","Баганын урт нь бүлэг эсвэл төрлийн нийтэлсэн хувийг 0–100%-ийн ижил хэмжээсээр илтгэнэ."],
 waveRanges:["가로 위치는 청취 시간 구간의 순서를 보여 줍니다. 구간의 실제 폭은 서로 다릅니다.","Vị trí ngang thể hiện thứ tự các khoảng. Độ dài các khoảng thời gian khác nhau.","Horizontal position follows band order. The intervals have different widths.","横向位置表示区间顺序，各区间的实际宽度不同。","Хэвтээ байрлал бүлгийн дарааллыг харуулна. Хугацааны бүлгүүд өөр өөр өргөнтэй."],
 orbitParticles:["빛 입자는 채워진 호를 강조합니다. 입자 하나가 응답자 한 명을 뜻하지 않습니다.","Các hạt sáng làm nổi bật cung đã tô. Mỗi hạt không đại diện cho một người trả lời.","Particles emphasize the filled arc. A particle does not represent a respondent.","光粒突出显示填充弧线；单个光粒不代表一位受访者。","Гэрлийн цэг нь дүүргэсэн нумыг тодруулна. Нэг цэг нь нэг оролцогчийг илэрхийлэхгүй."],
 waveScope:['전체 표본 · 청취 시간','Toàn mẫu · Thời lượng nghe','Full sample · Listening time','全样本 · 聆听时长','Нийт түүвэр · Сонсох хугацаа'],
 waveBandPending:['별도 공개 비율 없음','Chưa công bố tỷ lệ riêng','No separate share released','未单独公布比例','Тусдаа хувь нийтлээгүй'],
 wavePendingNote:['—는 별도 공개 비율이 없는 구간입니다.','Dấu — chỉ khoảng chưa có tỷ lệ công bố riêng.','A dash marks a band without a separately published share.','— 表示该区间尚无单独公布的比例。','Зураас нь хувь нь тусдаа нийтлэгдээгүй бүлгийг тэмдэглэнэ.'],
 waveOtherBands:['별도로 공개된 집계 구간','Các khoảng gộp hoặc khác ranh giới do nguồn công bố','Other ranges released by the data source','数据源公布的其他区间','Өгөгдлийн эх сурвалжийн нийтэлсэн бусад бүлэг'],
 waveOtherBandsNote:['이 비율은 표시된 구간 전체에 해당합니다.','Tỷ lệ áp dụng cho toàn bộ khoảng được ghi.','Each share applies to the full range shown.','比例适用于标注的完整区间。','Хувь нь тэмдэглэсэн бүх мужид хамаарна.'],
 flow:['장르마다 한 줄입니다. 점의 위치는 공통 0–100% 축에서 공개된 선택 비율을 나타냅니다.','Mỗi hàng là một thể loại. Vị trí chấm trên trục 0–100% thể hiện tỷ lệ lựa chọn đã công bố.','Each row is a genre. Dot position on the shared 0–100% axis encodes its released selection share.','每行代表一种音乐类型。圆点在共同的 0–100% 轴上表示已公开的选择比例。','Мөр бүр нэг хөгжмийн төрөл. 0–100%-ийн нэг тэнхлэг дээрх цэг нь нийтэлсэн сонголтын хувийг илэрхийлнэ.'],
 flowScale:['공개 선택 비율','Tỷ lệ lựa chọn công bố','Released selection share','公开选择比例','Нийтэлсэн сонголтын хувь'],
 flowPrecision:['막대 길이는 공개된 선택 비율입니다. 5% 미만은 수치 표시 없이 글자로 나타냅니다.','Độ dài thanh biểu thị tỷ lệ lựa chọn đã công bố. Mức dưới 5% chỉ có nhãn.','Bar lengths show released selection shares. Shares below 5% are shown as text.','条形长度表示已公开的选择比例。低于 5% 的比例仅用文字标注。','Баганын урт нь нийтэлсэн сонголтын хувийг харуулна. 5%-аас багыг бичгээр тэмдэглэнэ.'],
 flowBelow:['5% 미만은 글자로만 표시합니다.','Mức dưới 5% chỉ có nhãn.','Shares below 5% are shown as text.','低于 5% 的比例仅用文字标注。','5%-аас багыг бичгээр тэмдэглэнэ.'],
 flowOrderName:['이름순','Xếp theo tên thể loại','Sorted by genre name','按类型名称排序','Төрлийн нэрээр эрэмбэлсэн'],
 flowOrderShare:['선택 비율이 높은 순','Xếp theo tỷ lệ từ cao đến thấp','Sorted by share, highest first','按选择比例从高到低排序','Сонголтын хувиар ихээс бага руу эрэмбэлсэн'],
 unknown:['5% 미만은 정확한 호 길이나 막대 길이를 표시하지 않습니다.','Nhóm < 5% chỉ có nhãn, không vẽ độ dài hoặc độ dày định lượng.','Below-5% groups have labels only, with no quantitative arc or width.','低于5%的组仅标注，不绘制定量弧长或带宽。','5%-аас бага бүлэгт зөвхөн шошго, тоон өргөн байхгүй.'],
};
const aw=k=>tr(artWords[k]);
function artDefs(svg){const d=add(svg,'defs',{});const g=add(d,'radialGradient',{id:'art-halo'});add(g,'stop',{offset:0,'stop-color':'#25385e','stop-opacity':.58});add(g,'stop',{offset:1,'stop-color':'#050914','stop-opacity':0});add(svg,'circle',{cx:260,cy:222,r:218,fill:'url(#art-halo)'});return d;}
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
const listeningRanges=generationBinEdges.slice(0,-1).map((from,i)=>({
  from,to:generationBinEdges[i+1]-1,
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

function listeningDistribution(){
 const released=rows('minutes');
 const bands=listeningRanges.map(range=>{
   const match=released.find(band=>band.from===range.from&&band.to===range.to);
   return match??{...range,label:durationMark(range)+' '+tx('min'),percent:null};
 });
 // Preserve source ranges spanning several slots. Rounded combined shares
 // cannot be assigned to smaller bands or reconstructed from other ranges.
 const other=released.filter(band=>!bands.includes(band));
 return {bands,other};
}

function listeningValue(band){
 return band.percent===null?aw('waveBandPending'):share(band.percent);
}

function listeningOtherRanges(other){
 const group=el('div',undefined,'generation-other');
 group.append(el('strong',aw('waveOtherBands')));
 const list=el('ul');
 for(const band of other)list.append(el('li',band.label+' · '+listeningValue(band)));
 group.append(list,el('p',aw('waveOtherBandsNote')));
 return group;
}

function listeningWave({bands,other}){
 const figure=el('div',undefined,'generation-landscape');
 const svg=S('svg',{viewBox:'0 0 640 400',class:'generation-svg',role:'group','aria-label':aw('waveScope')});
 figure.append(svg);
 const plot={left:26,right:614,axis:353};
 const heights=bands.map(band=>band.percent??0);
 const max=Math.max(...heights);
 const baselineSpacing=184/(bands.length-1);
 const finalBaseline=331;
 const centerSpacing=494/(bands.length-1);
 const ceiling=Math.max(20,Math.ceil(max/10)*10);
 const baselines=bands.map((_,i)=>finalBaseline-(bands.length-1-i)*baselineSpacing);
 // All published ridges share the same scale above their own baselines.
 const scale=Math.min(156/ceiling,...heights.flatMap((height,i)=>
   height>0?[(baselines[i]-50)/height]:[]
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
 const backdrop=add(defs,'radialGradient',{id:'landscape-listening',cx:'69%',cy:'19%',r:'90%'});
 for(const [offset,color] of [[0,'#102B3C'],[.53,'#0B1725'],[1,'#080F1A']]){
   add(backdrop,'stop',{offset,'stop-color':color});
 }
 const grain=add(defs,'pattern',{id:'landscape-grain-listening',width:13,height:11,patternUnits:'userSpaceOnUse'});
 add(grain,'circle',{cx:2,cy:3,r:.55,fill:'#9CB3C8',opacity:.23});
 add(grain,'circle',{cx:8,cy:8,r:.4,fill:'#9CB3C8',opacity:.17});
 const grid=add(svg,'g',{'aria-hidden':'true'});
 add(grid,'rect',{width:640,height:400,rx:14,fill:`url(#landscape-listening)`});
 add(grid,'rect',{x:plot.left,y:21,width:plot.right-plot.left,height:plot.axis-21,fill:`url(#landscape-grain-listening)`,opacity:.42});
 for(const y of [55,93,131,169,207,245,283,321]){
   add(grid,'line',{x1:plot.left,x2:plot.right,y1:y,y2:y,class:'generation-gridline','stroke-dasharray':'2 5'});
 }
 for(const x of [44,113,182,251,320,389,458,527,596]){
   add(grid,'line',{x1:x,x2:x,y1:21,y2:plot.axis,class:'generation-gridline'});
 }
 const layers=add(svg,'g',{class:'generation-layers','aria-hidden':'true'});
 const axis=add(svg,'g',{'aria-hidden':'true'});
 add(axis,'line',{x1:plot.left,x2:plot.right,y1:plot.axis,y2:plot.axis,stroke:'#607D93'});
 if(max>0){
   // The bracket shows the same height calibration used for every ridge.
   const step=ceiling<=30?10:20, floor=plot.axis-50, top=floor-step*scale;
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
      el('strong',band.label+' · '+listeningValue(band))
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
   const layer=add(layers,'g',{class:'generation-layer'});
   shapes.push(layer);
   if(height){
     const gradient=ridgeGradient(defs,`ridge-${index}`,colors);
     add(layer,'line',{x1:plot.left,x2:plot.right,y1:y,y2:y,stroke:colors[0],'stroke-opacity':.12});
     const contour=ridgeContour(plot.left,plot.right,x,y,height,index);
     const area=contour+` L${plot.left} ${y} Z`;
     const shape=add(layer,'path',{d:area,fill:gradient,class:'generation-fill'});
     const lightId=`ridge-light-${index}`;
     const light=add(defs,'radialGradient',{
       id:lightId,gradientUnits:'userSpaceOnUse',cx:0,cy:0,r:1,
       gradientTransform:`translate(${x+26} ${top+height*.31}) scale(${78+height*.27} ${height*.74})`,
     });
     add(light,'stop',{offset:0,'stop-color':colors[0],'stop-opacity':.29});
     add(light,'stop',{offset:.44,'stop-color':colors[1],'stop-opacity':.18});
     add(light,'stop',{offset:1,'stop-color':colors[1],'stop-opacity':0});
     add(layer,'path',{d:area,fill:`url(#${lightId})`,'pointer-events':'none'});
     const rimId=`ridge-rim-${index}`;
     const rim=add(defs,'linearGradient',{id:rimId,gradientUnits:'userSpaceOnUse',x1:plot.left,x2:plot.right});
     const crest=(x-plot.left)/(plot.right-plot.left);
     for(const [offset,opacity] of [[0,.12],[crest*.67,.53],[crest,.91],[crest+(1-crest)*.42,.55],[1,.11]]){
       add(rim,'stop',{offset,'stop-color':colors[0],'stop-opacity':opacity});
     }
     add(layer,'path',{d:contour,fill:'none',stroke:`url(#${rimId})`,class:'generation-crest'});
     interactive(shape,index);
   }
   add(axis,'line',{x1:x,x2:x,y1:plot.axis,y2:plot.axis+6,stroke:'#9CB3C8'});
   const name=band.label+' · '+listeningValue(band);
   const control=add(marks,'g',{role:'button',tabindex:0,'aria-label':name,'aria-pressed':'false'});
   controls.push(control);
   interactive(control,index);
   control.addEventListener('focus',()=>{focused=index;updateSelection();});
   control.addEventListener('blur',()=>{focused=-1;updateSelection();});
   control.addEventListener('keydown',event=>{
     if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleSelection(event,index);}
   });
   const targetHalf=Math.min(41,centerSpacing*.46);
   add(control,'rect',{x:x-targetHalf,y:plot.axis-17,width:2*targetHalf,height:60,fill:'transparent'});
   if(band.percent===null){
     text(control,x,plot.axis-7,'—',{class:'generation-pending'});
   }else{
     add(control,'rect',{x:x-targetHalf,y:top-40,width:2*targetHalf,height:69,fill:'transparent'});
     if(height)add(control,'circle',{cx:x,cy:top,r:3,fill:'#E3EDF5',stroke:colors[0],'stroke-width':1.1});
     text(control,x,top-12,listeningValue(band),{class:'generation-share',fill:colors[0]});
   }
   const tick=text(control,x,plot.axis+18,'',{class:'generation-tick'});
   add(tick,'tspan',{x},fmt(band.from)+'–');
   add(tick,'tspan',{x,dy:19},fmt(band.to));
 });
 figure.append(tooltip);
 if(other.length)figure.append(listeningOtherRanges(other));
 svg.addEventListener('click',()=>{pinned=-1;focused=-1;hovered=-1;updateSelection();});
 figure.addEventListener('keydown',event=>{
   if(event.key==='Escape'){pinned=-1;focused=-1;hovered=-1;updateSelection();}
 });
 if(!reduced&&!motionPreference.matches&&'IntersectionObserver'in window){
   generationEntrance=new IntersectionObserver(entries=>{
     if(!entries.some(entry=>entry.isIntersecting))return;
     generationEntrance.disconnect();
     figure.classList.add('generation-reveal');
   },{threshold:.22});
   generationEntrance.observe(figure);
 }
 return figure;
}

function generationPrecision({bands,other}){
 const chart=el('div',undefined,'generation-precision');
 chart.setAttribute('role','group');
 chart.setAttribute('aria-label',aw('waveScope'));
 chart.tabIndex=0;
 for(const band of bands){
   const row=el('div',undefined,'generation-bar-row');
   row.append(el('span',band.label),el('strong',listeningValue(band)));
   if(band.percent>0){
     const track=el('progress',undefined,'generation-bar');
     track.max=100;
     track.value=band.percent;
     track.setAttribute('aria-hidden','true');
     row.append(track);
   }
   chart.append(row);
 }
 const scale=el('div',undefined,'generation-bar-scale');
 for(const value of [0,25,50,75,100])scale.append(el('span',value+'%'));
 chart.append(scale);
 if(other.length)chart.append(listeningOtherRanges(other));
 return chart;
}
function genrePulse(bands){
  if(!bands.length)return el('p',t('noData'),'genre-pulse-empty');
  const figure=el('figure',undefined,'genre-pulse');
  figure.setAttribute('aria-label',aw('flowScale'));
  const plot=el('div',undefined,'genre-pulse-plot');
  if(bands.length>6){
    plot.tabIndex=0;
    plot.setAttribute('role','region');
    plot.setAttribute('aria-label',aw('flowScale'));
  }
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
  const list=el('ol',undefined,'genre-pulse-list');
  list.setAttribute('role','list');
  for(const band of bands){
    const row=el('li',undefined,'genre-pulse-row');
    row.dataset.genre=band.key;
    const meta=el('span',undefined,'genre-pulse-meta');
    meta.append(el('span',band.label),el('strong',share(band.percent)));
    const lane=el('span',undefined,'genre-pulse-lane');
    lane.setAttribute('aria-hidden','true');
    const position=band.percent;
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
function culturalPending(){
 const panel=el('div',undefined,'culture-pending');
 const orbit=S('svg',{viewBox:'0 0 320 320',class:'culture-orbit','aria-hidden':'true'});
 for(const radius of [120,146]){
   add(orbit,'circle',{cx:160,cy:160,r:radius,fill:'none',stroke:'#647995','stroke-dasharray':'3 7','stroke-opacity':.55});
 }
 const content=el('div',undefined,'culture-pending-content');
 const dimensions=el('div',undefined,'culture-dimensions');
 dimensions.append(el('span',aw('cultureDimension')),el('span','×','culture-times'),el('span',aw('cultureGenre')));
 content.append(dimensions,el('strong',aw('culturePending')));
 panel.append(orbit,content);
 return panel;
}

function draw(key){
 if(key==='culture')return culturalPending();
 if(key==='generation'){
  generationEntrance?.disconnect();
  const distribution=listeningDistribution();
  return precision?generationPrecision(distribution):listeningWave(distribution);
 }
 const a=['minutes','stress','genres'].includes(key)?rows(key):[];const svg=baseSvg(chapters[active][1]);const has=latest?.ready&&a.length;
 if(precision&&has){
   const height=Math.min(48,370/a.length);
   for(const [index,band] of a.entries()){
     const y=42+index*height, selected=key==='minutes'&&includesMinute(band);
     const group=add(svg,'g',selected?{'data-selected-band':band.label}:{});
     if(selected)add(group,'rect',{x:6,y:y-15,width:508,height:height-1,rx:4,fill:'#263653',stroke:'#d8bf91','stroke-width':.65});
     text(group,15,y,band.label,{'text-anchor':'start','font-size':11});
     add(group,'rect',{x:15,y:y+7,width:390,height:Math.max(8,height-22),rx:3,fill:'#25344d'});
     if(band.percent>0)add(group,'rect',{x:15,y:y+7,width:390*band.percent/100,height:Math.max(8,height-22),rx:3,fill:band.color});
     text(group,505,y+14,share(band.percent),{'text-anchor':'end','font-size':12,fill:band.color});
   }
   label(svg,210,437,'0% — 100%');
   return svg;
 }
 if(key==='genres'&&has){rings(svg);add(svg,'circle',{cx:260,cy:222,r:36,fill:'#14233a',stroke:'#dec79f'});text(svg,260,219,'MUSIC',{'font-size':12,fill:'#dec79f'});text(svg,260,235,'DNA',{'font-size':12,fill:'#dec79f'});a.forEach((d,i)=>{const ang=-Math.PI/2+i*2*Math.PI/a.length;const [x,y]=polar(a.length>8&&i%2?145:175,ang);add(svg,'line',{x1:260,y1:222,x2:x,y2:y,stroke:d.color,'stroke-opacity':.22});if(d.percent>0){const r=32*Math.sqrt(d.percent/100);add(svg,'circle',{cx:x,cy:y,r:r*1.9,fill:d.color,opacity:.08});add(svg,'circle',{cx:x,cy:y,r,fill:d.color,'fill-opacity':.77,stroke:d.color,'stroke-width':1});}else add(svg,'circle',{cx:x,cy:y,r:4,fill:'none',stroke:d.color,'stroke-dasharray':'2 2'});text(svg,x,y+3,String(i+1),{'font-size':10,fill:'#fff'});add(svg,'title',{},d.label+' '+share(d.percent));label(svg,x,Math.min(440,y+36),share(d.percent));});return svg;}
 if(key==='stress'&&has){particleOrbit(svg,a);return svg;}
 if(key==='minutes'&&has){
   rings(svg);
   for(const v of [25,50,75,100])label(svg,260,222-v*1.92+12,v+'%');
   for(const [index,band] of a.entries()){
     const angle=-Math.PI/2+(index+.5)*2*Math.PI/a.length;
     const [x,y]=polar(192,angle), selected=includesMinute(band);
     const c=selected?'#f4d596':band.color;
     const group=add(svg,'g',selected?{'data-selected-band':band.label}:{});
     add(group,'line',{x1:260,y1:222,x2:x,y2:y,stroke:selected?c:'#465b7d',
       'stroke-opacity':selected?.7:.45,'stroke-width':selected?2:1});
     if(band.percent>0)add(group,'path',{
       d:arc(band.percent*1.92,angle-.38,angle+.38),
       fill:'none',stroke:c,'stroke-width':selected?12:9,'stroke-linecap':'round',
     });
     const [lx,ly]=polar(193,angle);
     text(group,lx,ly,`${index+1} · ${share(band.percent)}`,
       {'font-size':selected?13:11,'font-weight':selected?700:400,fill:c});
   }
   return svg;
 }
 if(key==='correlation'&&latest?.ready&&latest.correlation!==null){const r=latest.correlation;add(svg,'line',{x1:45,y1:230,x2:475,y2:230,stroke:'#677c9c','stroke-width':2});for(const v of [-1,-.5,0,.5,1]){const x=260+v*215;add(svg,'line',{x1:x,x2:x,y1:v===0?212:222,y2:239,stroke:v===0?'#c5d4ed':'#677c9c'});label(svg,x,258,fmt(v,1));}const x=260+r*215;add(svg,'circle',{cx:x,cy:230,r:24,fill:'#8da6f5',opacity:.14});add(svg,'circle',{cx:x,cy:230,r:7,fill:'#dec79f'});text(svg,x,193,'ρ ≈ '+fmt(r,1),{'font-size':22,fill:'#dec79f'});return svg;}
 if(key==='fingerprint'){rings(svg);for(const [r,v,c,max] of [[115,minutes,'#8da6f5',1440],[160,stress,'#e5c36e',10]]){add(svg,'circle',{cx:260,cy:222,r,fill:'none',stroke:c,'stroke-opacity':.2,'stroke-width':14});if(v!==null)ringArc(svg,r,v/max*100,c,12);}text(svg,260,210,minutes===null?'—':fmt(minutes)+' '+tx('min'),{'font-size':20,fill:'#8da6f5'});text(svg,260,242,stress===null?'—':fmt(stress)+'/10',{'font-size':20,fill:'#e5c36e'});return svg;}
 rings(svg);text(svg,260,222,t('noData'),{'font-size':15,fill:'#dec79f'});return svg;
}
function values(key){if(key==='flow')return orderFlowBands(rows('genres'),precision).map((r,i)=>[i+1+'. '+r.label,share(r.percent)]);if(key==='generation'){const {bands,other}=listeningDistribution();return [...bands,...other].map(band=>[band.label,listeningValue(band)]);}if(['genres','minutes','stress'].includes(key))return rows(key).map((r,i)=>[`${i+1}. ${r.label}`,share(r.percent)]);if(key==='correlation'&&latest?.ready&&latest.correlation!==null)return [['Spearman ρ','≈ '+fmt(latest.correlation,1)]];if(key==='fingerprint')return [[t('yourTime'),minutes===null?'—':fmt(minutes)],[t('yourStress'),stress===null?'—':fmt(stress)]];return [];}
function chartMethod(chapter){
 const key=chapter[0];
 if(key==='culture')return aw('cultureMethod');
 if(key==='generation')return precision
   ?aw('wavePrecision')+' '+aw('wavePendingNote')
   :[aw('wave'),aw('waveRanges'),aw('wavePendingNote')].join(' ');
 if(key==='flow')return precision
   ?aw('flowPrecision')+' '+aw('flowOrderShare')+'.'
   :[aw('flow'),aw('flowBelow'),aw('flowOrderName')+'.'].join(' ');
 if(precision&&['minutes','stress','genres'].includes(key))return aw('bars')+' '+aw('unknown');
 if(key==='stress')return [tr(chapter[4]),aw('orbitParticles'),aw('unknown')].join(' ');
 return tr(chapter[4]);
}

function renderVisual(animateFlow=false){
 const chapter=chapters[active], key=chapter[0];
 const pendingCulture=key==='culture';
 const motionLocked=(key==='generation'||key==='flow')&&motionPreference.matches;
 const canCompare=['minutes','stress','genres','generation','flow'].includes(key);
 $('story-visual-title').textContent=chapter[1];
 $('story-visual').dataset.motion=reduced||motionLocked?'off':'on';
 $('story-toolbar').hidden=pendingCulture;
 $('story-data-table').hidden=pendingCulture;
 $('story-art').textContent=t('art');
 $('story-precision').textContent=t('precision');
 $('story-art').setAttribute('aria-pressed',String(!precision||!canCompare));
 $('story-precision').setAttribute('aria-pressed',String(precision&&canCompare));
 $('story-art').disabled=$('story-precision').disabled=!canCompare;
 $('story-motion').textContent=t('motion');
 $('story-motion').setAttribute('aria-pressed',String(reduced||motionLocked));
 $('story-motion').disabled=motionLocked;
 if(key==='flow')renderStoryFlow($('story-graphic'),animateFlow);
 else $('story-graphic').replaceChildren(draw(key));
 const method=chartMethod(chapter);
 $('story-caption').textContent=pendingCulture?'':method;
 $('story-caption').hidden=pendingCulture;
 const narrativeMethod=$('method-'+key);
 if(narrativeMethod)narrativeMethod.textContent=t('method')+' · '+method;
 const entries=values(key);
 $('story-legend').replaceChildren(...(key==='generation'?[]:entries).map(([name,value])=>{
   const item=el('span',name+' · ');
   item.append(el('b',value));
   return item;
 }));
 $('story-table-title').textContent=t('table');
 const table=$('story-values');
 table.replaceChildren();
 if(pendingCulture)return;
 const header=el('tr');
 for(const title of [t('label'),t('value')]){
   const column=el('th',title);
   column.scope='col';
   header.append(column);
 }
 table.append(header);
 for(const [name,value] of entries){
   const row=el('tr');
   row.append(el('td',name),el('td',value));
   table.append(row);
 }
 if(!entries.length){
   const row=el('tr'),cell=el('td',t('noData'));
   cell.colSpan=2;
   row.append(cell);
   table.append(row);
 }
}
function choose(i,scroll=false){
 if(i<0||i>=chapters.length)return;
 active=i;
 for(const [index,section] of [...document.querySelectorAll('.story-step')].entries()){
   if(i===index)section.setAttribute('aria-current','step');
   else section.removeAttribute('aria-current');
 }
 for(const [index,button] of [...$('story-nav').children].entries()){
   button.setAttribute('aria-pressed',String(i===index));
 }
 renderVisual();
 if(scroll){
   const id='chapter-'+chapters[i][0];
   const hash='#'+id;
   if(location.hash!==hash)history.replaceState(history.state,'',hash);
   $(id).scrollIntoView({behavior:'instant',block:'start'});
 }
}
function rangeInput(kind,max,label,chapter){const wrap=el('div',undefined,'story-input');const id='input-'+kind+'-'+chapter;const l=el('label',label);l.htmlFor=id;const output=el('output',kind==='minutes'?(minutes===null?t('choose'):fmt(minutes)):(stress===null?t('choose'):fmt(stress)));const input=el('input');input.type='range';input.id=id;input.min='0';input.max=String(max);input.value=String(kind==='minutes'?(minutes??60):(stress??5));input.setAttribute('aria-label',label);const change=()=>{if(kind==='minutes')minutes=Number(input.value);else stress=Number(input.value);output.textContent=fmt(Number(input.value));document.querySelectorAll(`input[data-kind="${kind}"]`).forEach(n=>{n.value=input.value;n.nextElementSibling.textContent=output.textContent;});updateInsights();renderVisual();};input.addEventListener('input',change);input.addEventListener('change',change);input.dataset.kind=kind;wrap.append(l,input,output);return wrap;}
function updateInsights(){
 for(const [key] of chapters){
   const node=$('insight-'+key);
   if(node)node.textContent=insight(key);
 }
}

function renderContent(){
 document.querySelectorAll('[data-story]').forEach(node=>node.textContent=t(node.dataset.story));
 $('story-source').textContent=t('scope')+' '+t('rounding');
 $('story-status').textContent=failed?tx(latest?'stale':'unavailable')
   :latest?tx(latest.ready?'note':'insufficient'):tx('loading');
 $('story-sample').textContent=latest?.ready?tx('sample')+' · '+fmt(latest.sample):'—';
 $('story-refresh').disabled=pending;
 updateInsights();
 renderVisual();
}

function build(){
 observer?.disconnect();
 $('story-nav').replaceChildren();
 $('story-steps').replaceChildren();
 chapters.forEach((chapter,index)=>{
   const [key,title,question,lead]=chapter;
   const number=String(index+1).padStart(2,'0');
   const button=el('button',number+' · '+title,'story-btn');
   button.type='button';
   button.addEventListener('click',()=>choose(index,true));
   $('story-nav').append(button);
   const section=el('section',undefined,'story-step');
   section.id='chapter-'+key;
   section.dataset.index=index;
   const card=el('div',undefined,'story-card');
   card.append(el('p',number+' / '+title,'story-kicker'),el('h2',tr(question)),el('p',tr(lead)));
   if(key==='genres'||key==='flow')card.append(el('p',t('genreScope'),'story-note'));
   if(key==='culture')card.append(el('p',aw('cultureOptionsLabel')+' · '+aw('cultureOptions'),'story-note'));
   if(key==='minutes'||key==='fingerprint'){
     card.append(rangeInput('minutes',1440,t('yourTime'),key));
     if(key==='fingerprint')card.append(rangeInput('stress',10,t('yourStress'),key));
     card.append(el('p',t('local'),'story-note'));
   }
   const finding=el('div',undefined,'story-insight');
   const result=el('span',insight(key));
   result.id='insight-'+key;
   if(key==='minutes')result.setAttribute('aria-live','polite');
   const summaryTitle=key==='minutes'?'selection':key==='fingerprint'?'inputValues':'insight';
   finding.append(el('strong',t(summaryTitle)),result);
   const method=el('p',t('method')+' · '+chartMethod(chapter),'story-note');
   method.id='method-'+key;
   card.append(finding,method);
   section.append(card);
   $('story-steps').append(section);
 });
 choose(active);
 renderContent();
 if('IntersectionObserver'in window){
   observer=new IntersectionObserver(entries=>{
     const candidates=entries.filter(entry=>entry.isIntersecting)
       .sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
     if(!candidates.length)return;
     const index=Number(candidates[0].target.dataset.index);
     if(index!==active)choose(index);
   },{rootMargin:'-40% 0px -35% 0px',threshold:0});
   document.querySelectorAll('.story-step').forEach(node=>observer.observe(node));
 }
}
async function refresh(){if(pending||document.hidden)return;pending=true;lastAttempt=Date.now();$('story-refresh').disabled=true;const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const result=await fetchPublicSummary(c.signal,undefined,{minuteBandLimit:listeningRanges.length});if(result.genres.some((v,i)=>result.genres.findIndex(x=>x.key===v.key)!==i))throw Error('duplicate genre');latest=result;failed=false;}catch{failed=true;}finally{clearTimeout(timer);pending=false;renderContent();}}
motionPreference.addEventListener?.('change',e=>{reduced=e.matches;renderVisual()});
$('story-art').addEventListener('click',()=>{precision=false;renderVisual(true)});$('story-precision').addEventListener('click',()=>{precision=true;renderVisual(true)});$('story-motion').addEventListener('click',()=>{reduced=!reduced;renderVisual()});$('story-refresh').addEventListener('click',refresh);$('language').addEventListener('change',build);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastAttempt>=300000)refresh()});
build();
const initialChapter=chapters.findIndex(([key])=>'#chapter-'+key===location.hash);
if(initialChapter>=0)choose(initialChapter,true);
refresh();setInterval(refresh,300000);
