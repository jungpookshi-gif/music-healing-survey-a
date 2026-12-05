import {fetchPublicSummary} from '../../assets/scripts/api/public-summary.js';
import {genres as releaseGenres, translations as releaseText} from '../../assets/scripts/i18n/results.js';
import {galaxyRenderer} from './galaxy-renderer.js';
import {researchContent} from './research-view.js';
import {TRACKS} from './tracks.js';
import {languages as langs} from '../../assets/scripts/i18n/languages.js';

'use strict';
const params=new URLSearchParams(location.search);
const embedded=params.has('embed')&&parent!==window;
document.documentElement.classList.toggle('is-embedded',embedded);
let lang=0;
try{lang=Math.max(0,langs.indexOf(localStorage.getItem('mhd.language')))}catch{}
const words={preview:['독립 미리보기','Preview độc lập','Standalone preview','独立预览','Бие даасан туршилт'],eyebrow:['EXPLORE / 01 — 음악의 별지도','EXPLORE / 01 — BẢN ĐỒ SAO ÂM NHẠC','EXPLORE / 01 — MUSIC STAR ATLAS','EXPLORE / 01 — 音乐星图','EXPLORE / 01 — ХӨГЖМИЙН ОДНЫ ЗУРАГ'],intro:['음악 청취의 세계를 별자리로 탐색하세요. 13가지 장르를 선택하고 3차원 공간을 움직이며 탐색하세요.','Khám phá thế giới nghe nhạc qua 13 chòm sao. Xoay không gian 3D, phóng to và chọn thể loại để khám phá.','Explore the world of listening through 13 genre constellations. Rotate, zoom and select a star in 3D.','通过13个音乐类型星座探索聆听世界。旋转、缩放并选择星星。','13 төрлийн хөгжмийн одны орноор аялан 3D орон зайг эргүүлж, томруулж судлаарай.'],catalog:['장르 별자리','chòm sao thể loại','genre constellations','类型星座','төрлийн одны орон'],music:['음악 우주','Vũ trụ âm nhạc','Music Universe','音乐宇宙','Хөгжмийн орчлон'],data:['데이터 우주','Vũ trụ dữ liệu','Data Universe','数据宇宙','Өгөгдлийн орчлон'],scene:['3D CATALOGUE','DANH MỤC 3D','3D CATALOGUE','3D 类型目录','3D ТӨРЛИЙН ЖАГСААЛТ'],reset:['중심','Đặt lại','Reset','重置','Дахин тохируулах'],drift:['자동 탐색','Du hành','Drift','漫游','Аялах'],flat:['2D','2D','2D','2D','2D'],hint:['드래그: 회전 · 휠/핀치: 확대 · 별 선택','Kéo: xoay · Cuộn/chụm: zoom · Chọn sao','Drag: rotate · Wheel/pinch: zoom · Select star','拖动旋转 · 滚轮/双指缩放 · 选择星星','Чирэх: эргүүлэх · Чимхэх: томруулах · Од сонгох'],pendingTitle:['공개 데이터 연결 전','Chưa kết nối dữ liệu công khai','Public data not connected','尚未连接公开数据','Нийтийн өгөгдөл холбогдоогүй'],pending:['승인된 집계가 연결되면 별의 면적이 장르 비율을 나타냅니다. 현재 실제 설문값은 없습니다.','Khi có thống kê tổng hợp được duyệt, diện tích sao sẽ biểu diễn tỷ trọng thể loại. Bản này không chứa số liệu khảo sát.','When approved aggregates are available, star area can encode genre shares. No survey values are included in this preview.','接入经批准的汇总数据后，星星面积将表示类型占比。本预览不含调查数值。','Батлагдсан нэгтгэл холбогдвол одны талбай төрлийн хувийг илтгэнэ. Энэ хувилбарт судалгааны тоо байхгүй.'],returnMusic:['음악 우주로 돌아가기','Về vũ trụ âm nhạc','Return to Music Universe','返回音乐宇宙','Хөгжмийн орчлонд буцах'],selected:['선택한 별자리','Chòm sao đang chọn','Selected constellation','所选星座','Сонгосон одны орон'],research:['연구 통계','Thống kê nghiên cứu','Research statistics','研究统计','Судалгааны статистик'],notConnected:['연결되지 않음','Chưa kết nối','Not connected','未连接','Холбогдоогүй'],audio:['음악 라이브러리','Thư viện nhạc','Music library','音乐库','Хөгжмийн сан'],noAudio:['승인된 음원 없음','Chưa có nhạc được duyệt','No approved audio','无获准音频','Зөвшөөрсөн аудио байхгүй'],focus:['별로 이동','Bay đến sao','Fly to star','飞向星星','Од руу нисэх'],next:['다음 별 →','Sao tiếp theo →','Next star →','下一颗星 →','Дараагийн од →'],index:['장르 목록','Danh mục thể loại','Genre index','类型索引','Төрлийн жагсаалт'],search:['장르 검색…','Tìm thể loại…','Search genres…','搜索类型…','Төрөл хайх…'],empty:['검색 결과 없음','Không tìm thấy','No matching genres','没有匹配项','Илэрц алга'],note:['설계 미리보기: 별의 위치·거리·배경 입자는 시각적 배치이며 실제 음향 유사성, 응답자 수 또는 연구 결과를 뜻하지 않습니다. 외부 API 접속 및 데이터 전송이 없습니다.','Preview thiết kế: vị trí, khoảng cách và bụi sao chỉ là bố cục minh họa, không biểu diễn độ tương đồng âm học, số người hay kết quả nghiên cứu. Không kết nối API hoặc gửi dữ liệu.','Design preview: positions, distances and decorative particles do not represent acoustic similarity, respondent counts or findings. No API connections or data transmission.','设计预览：位置、距离和背景星尘仅为视觉布局，不代表声音相似度、受访人数或研究结果。不连接API或传输数据。','Загварын туршилт: байрлал, зай, одны тоос нь дүрслэлийн зохиомж бөгөөд дууны төстэй байдал, оролцогчийн тоо, үр дүнг илтгэхгүй. API холболт, өгөгдөл дамжуулалт байхгүй.']};
Object.assign(words,{
 home:["홈", "Trang chủ", "Home", "首页", "Нүүр"],
 survey:["설문", "Khảo sát", "Survey", "问卷", "Асуулга"],
 story:["데이터 스토리", "Câu chuyện dữ liệu", "Data Story", "数据故事", "Өгөгдлийн түүх"],
 admin:["관리자", "Quản trị", "Private Admin", "管理入口", "Админ"],
 galaxyView:["은하 보기", "Xem thiên hà", "Galaxy View", "星系视图", "Галактик"],
 precisionView:["정밀 비교", "So sánh chính xác", "Precision View", "精确比较", "Нарийн харьцуулалт"],
 quality:["렌더링 품질", "Chất lượng đồ họa", "Rendering quality", "渲染质量", "Дүрслэх чанар"],
 automatic:["자동", "Tự động", "Auto", "自动", "Автомат"],
 low:["낮음", "Thấp", "Low", "低", "Бага"],
 high:["높음", "Cao", "High", "高", "Өндөр"],
 volume:["음량", "Âm lượng", "Volume", "音量", "Дууны хэмжээ"],
 otherMeasures:["스트레스·청취 시간·상관계수", "Stress, thời lượng nghe và tương quan", "Stress, listening time and correlation", "压力、收听时间及相关性", "Стресс, сонсох хугацаа, хамаарал"],
 areaNote:["원 면적은 공개 비율에 비례합니다. 고정 화면 척도를 쓰며 0%로 반올림된 항목은 < 5%로 표시합니다.", "Diện tích đĩa tỷ lệ với tỷ trọng công bố. Thang đo cố định theo màn hình; nhóm làm tròn về 0% được ghi < 5%.", "Disk area follows published share on a fixed screen scale. Shares rounded to zero are listed as < 5%.", "圆盘面积按固定屏幕比例表示公开占比。舍入为零的占比显示为 < 5%。", "Дугуйн талбай нийтэлсэн хувьтай харьцаатай. Тэг рүү тоймлосон утгыг < 5% гэж харуулна."],
 noGenreShare:["개별 장르 비율 미공개", "Chưa công bố tỷ trọng riêng", "Individual genre share unavailable", "未公开该类型的单独占比", "Төрлийн тусгай хувь нийтлэгдээгүй"],
 provenance:["출처: Phase 9 절차적 합성", "Nguồn: nhạc tổng hợp theo thuật toán Phase 9", "Source: Phase 9 procedural synthesis", "来源：Phase 9 程序合成", "Эх үүсвэр: Phase 9 алгоритмын синтез"],
 privateAudio:["비공개 검토 전용 · 공개 배포 권리 확인 대기", "Chỉ dùng để duyệt riêng · đang chờ xác nhận quyền công bố", "Private review only · public redistribution pending", "仅供私下审核 · 待确认公开发行权", "Зөвхөн хувийн хяналт · нийтлэх эрх хүлээгдэж байна"],
 privateOnly:["비공개 검토 전용", "Chỉ duyệt riêng", "Private review only", "仅供私下审核", "Зөвхөн хувийн хяналт"],
 reduceHint:["동작 줄이기 설정으로 자동 이동이 꺼졌습니다.", "Drift đang tắt theo cài đặt giảm chuyển động.", "Drift is disabled by the reduced-motion preference.", "按减少动态效果的设置停用漫游。", "Хөдөлгөөн багасгах тохиргоогоор автомат аялал идэвхгүй."],
"galaxy": ["은하", "Thiên hà", "Galaxy", "星系", "Галактик"], "system": ["장르 별자리", "Hệ sao thể loại", "Genre system", "类型星系", "Төрлийн систем"], "settings": ["설정", "Cài đặt", "Settings", "设置", "Тохиргоо"], "starSize": ["별 크기", "Kích thước sao", "Star size", "星星大小", "Одны хэмжээ"], "glowSize": ["별빛", "Quầng sáng", "Glow", "光晕", "Гэрэлтэлт"], "density": ["배경 별 밀도", "Mật độ sao nền", "Background density", "背景星密度", "Дэвсгэр одны нягт"], "group": ["탐색 그룹", "Nhóm khám phá", "Discovery group", "探索分组", "Судлах бүлэг"], "groupNote": ["그룹은 탐색용 분류이며 통계적 유사성이 아닙니다.", "Nhóm chỉ phục vụ điều hướng, không phải cụm tương đồng thống kê.", "Groups are editorial navigation, not measured similarity.", "分组仅供导航，不代表测量的相似性。", "Бүлэг нь чиглүүлэг бөгөөд хэмжсэн төстэй байдал биш."], "close": ["닫기", "Đóng", "Close", "关闭", "Хаах"], "journey": ["별 사이 여행", "Hành trình", "Journey", "星际旅行", "Аялал"], "from": ["출발", "Điểm đi", "From", "起点", "Эхлэл"], "to": ["도착", "Điểm đến", "To", "终点", "Төгсгөл"], "journeyNote": ["두 별 사이의 시각적 이동입니다. 유사성 경로가 아닙니다.", "Chuyến bay trực tiếp giữa hai sao, không phải đường tương đồng.", "Direct visual flight, not a similarity path.", "两颗星之间的视觉飞行，不代表相似性路径。", "Хоёр одны хоорондох дүрслэх нислэг, төстэй байдлын зам биш."], "start": ["출발", "Khởi hành", "Start", "开始", "Эхлэх"], "stop": ["정지", "Dừng", "Stop", "停止", "Зогсоох"], "library": ["음악 라이브러리", "Thư viện âm nhạc", "Music library", "音乐库", "Хөгжмийн сан"], "demoAudio": ["2곡 · 로컬 미리보기", "2 mẫu · preview riêng", "2 clips · local preview", "2段·本地预览", "2 жишээ · дотоод"], "previous": ["이전", "Bài trước", "Previous", "上一首", "Өмнөх"], "nextTrack": ["다음", "Bài tiếp", "Next", "下一首", "Дараах"], "repeat": ["반복", "Lặp", "Repeat", "循环", "Давтах"], "mute": ["음소거", "Tắt tiếng", "Mute", "静音", "Дуу хаах"], "hoverPlay": ["호버 재생", "Nghe khi rê chuột", "Hover play", "悬停试听", "Дээгүүр заахад тоглуулах"], "audioNote": ["Phase 9 합성 음원 · 개인 미리보기 전용. 연구 결과 또는 치료용 음원이 아닙니다.", "Âm thanh tổng hợp Phase 9 · chỉ dùng preview riêng; không phải kết quả nghiên cứu hay nhạc điều trị.", "Phase 9 synthesized clips · private preview only; not research findings or therapy.", "Phase 9 合成音频·仅限私人预览；并非研究结果或治疗音乐。", "Phase 9 нийлэг аялгуу · хувийн туршилт; судалгааны дүн, эмчилгээ биш."], "all": ["전체", "Tất cả", "All", "全部", "Бүгд"], "voice": ["보컬 / 대중", "Đại chúng / giọng hát", "Vocal / popular", "流行／人声", "Дуу хоолой / поп"], "beat": ["리듬 / 전자", "Nhịp / điện tử", "Rhythm / electronic", "节奏／电子", "Хэмнэл / электрон"], "instrument": ["기악 / 공간", "Nhạc cụ / không gian", "Instrumental / atmospheric", "器乐／氛围", "Хөгжим / орон зай"], "heritage": ["포크 / 전통", "Folk / truyền thống", "Folk / heritage", "民谣／传统", "Ардын / уламжлал"], "same": ["다른 별을 선택하세요.", "Hãy chọn hai sao khác nhau.", "Choose two different stars.", "请选择两颗不同的星。", "Өөр хоёр од сонгоно уу."], "arrived": ["도착", "Đã đến", "Arrived", "已到达", "Ирлээ"], "flight": ["이동 중", "Đang bay", "In flight", "飞行中", "Нисэж байна"], "audioError": ["음원을 재생할 수 없습니다.", "Không phát được âm thanh.", "Unable to play this clip.", "无法播放音频。", "Дуу тоглуулах боломжгүй."], "systemHint": ["음원 별을 선택해 재생하세요.", "Chọn sao bài nhạc để nghe.", "Select a track star to listen.", "选择音轨星试听。", "Дууны одыг сонгож сонсоно уу."]});
// Catalogue coordinates are editorial design coordinates, NOT acoustic or survey measurements.
const raw=[
[['팝','Nhạc Pop','Pop','流行音乐','Поп хөгжим'],'#8da6f5',[-1.05,.65,.25],['대중적인 음악 장르입니다.','Nhạc đại chúng, với nhiều phong cách và giai điệu.','Popular music with varied styles and melodies.','具有多种风格和旋律的大众音乐。','Олон хэв маяг, аялгуутай түгээмэл хөгжим.']],
[['발라드','Ballad','Ballad','抒情歌曲','Баллад'],'#d7a8db',[-.35,-.25,.95],['선율과 감정 표현을 중심으로 하는 음악입니다.','Thường chú trọng giai điệu và biểu đạt cảm xúc.','Music often emphasizing melody and emotional expression.','通常注重旋律和情感表达。','Аялгуу, сэтгэл хөдлөлийг илэрхийлэх хөгжим.']],
[['클래식 / 피아노','Cổ điển / Piano','Classical / Piano','古典／钢琴','Сонгодог / төгөлдөр хуур'],'#e5c36e',[.95,.65,-.25],['클래식 음악과 피아노 작품을 포함합니다.','Gồm nhạc cổ điển và các tác phẩm piano.','Classical music and piano works.','包括古典音乐和钢琴作品。','Сонгодог хөгжим, төгөлдөр хуурын бүтээл.']],
[['록 / 메탈','Rock / Metal','Rock / Metal','摇滚／金属','Рок / метал'],'#ee8585',[-1.55,1.18,-.8],['기타와 드럼 등 다양한 악기를 사용하는 음악입니다.','Thường sử dụng guitar, trống và nhiều cách biểu diễn.','Genres commonly featuring guitars and drums.','常使用吉他和鼓的音乐类型。','Гитар, бөмбөр түгээмэл ашигладаг төрөл.']],
[['힙합 / 랩','Hip-hop / Rap','Hip-hop / Rap','嘻哈／说唱','Хип-хоп / рэп'],'#eca76c',[-1.35,-.7,-.45],['리듬과 랩을 중심으로 하는 다양한 스타일입니다.','Các phong cách tập trung vào nhịp điệu và rap.','Styles centered on rhythm and rap.','以节奏与说唱为主的风格。','Хэмнэл, рэпэд төвлөрсөн хэв маяг.']],
[['알앤비 / 소울','R&B / Soul','R&B / Soul','节奏布鲁斯／灵魂乐','R&B / соул'],'#c58bb5',[-.7,-1.15,.4],['보컬, 리듬과 화성을 중심으로 하는 음악입니다.','Chú trọng giọng hát, nhịp điệu và hòa âm.','Music emphasizing vocals, rhythm and harmony.','注重人声、节奏与和声。','Дуу хоолой, хэмнэл, зохицлыг чухалчилдаг.']],
[['로파이 / 칠','Lo-fi / Chill','Lo-fi / Chill','低保真／Chill','Лоу-фай / чилл'],'#63d1c0',[.35,-.55,-.85],['질감과 분위기를 강조하는 음악 스타일입니다.','Âm nhạc chú trọng kết cấu và không khí.','Styles emphasizing texture and atmosphere.','强调音色质感和氛围。','Дууны бүтэц, уур амьсгалыг чухалчилдаг.']],
[['앰비언트 / 명상','Ambient / Thiền','Ambient / Meditation','氛围／冥想','Эмбиент / бясалгал'],'#86c8d9',[1.55,.05,.8],['공간감과 음향 질감을 활용하는 음악입니다.','Âm nhạc chú trọng không gian và kết cấu âm thanh.','Music emphasizing sonic space and texture.','注重声音空间和质感。','Дууны орон зай, бүтцийг чухалчилдаг.']],
[['재즈 / 블루스','Jazz / Blues','Jazz / Blues','爵士／布鲁斯','Жазз / блюз'],'#d1b68a',[.05,-1.35,-.1],['독특한 화성, 리듬과 연주 전통을 포함합니다.','Có truyền thống hòa âm, nhịp điệu và biểu diễn riêng.','Genres with distinctive harmonic and performance traditions.','具有独特和声与表演传统。','Өвөрмөц зохицол, тоглолтын уламжлалтай.']],
[['EDM / 전자 음악','EDM / Điện tử','EDM / Electronic','EDM／电子音乐','EDM / электрон'],'#9a8cff',[.05,1.35,-.65],['전자 음악 제작과 리듬의 다양한 스타일입니다.','Nhiều phong cách sản xuất và nhịp điệu điện tử.','Electronic production and rhythmic styles.','多种电子制作与节奏风格。','Электрон бүтээл, хэмнэлийн олон хэв маяг.']],
[['어쿠스틱 / 포크','Acoustic / Folk','Acoustic / Folk','原声／民谣','Акустик / фолк'],'#91c99a',[1.1,-1.05,.2],['어쿠스틱 악기와 포크 음악을 포함합니다.','Gồm nhạc acoustic và folk.','Acoustic instrumentation and folk music.','包括原声乐器与民谣。','Акустик зэмсэг, ардын хөгжим.']],
[['OST / 사운드트랙','OST / Nhạc phim','OST / Soundtrack','影视原声','Киноны хөгжим'],'#bec9f4',[.25,.25,1.15],['영화, 애니메이션, 게임의 사운드트랙입니다.','Nhạc phim, anime và trò chơi.','Film, animation and game soundtracks.','电影、动画和游戏原声。','Кино, анимэйшн, тоглоомын хөгжим.']],
[['전통음악','Nhạc truyền thống','Traditional','传统音乐','Уламжлалт хөгжим'],'#d4a66f',[1.72,.85,-.85],['다양한 문화의 전통 음악입니다.','Âm nhạc truyền thống từ nhiều bối cảnh văn hóa.','Traditional music across cultural contexts.','来自多种文化背景的传统音乐。','Олон соёлын уламжлалт хөгжим.']]];
const G=raw.map(([names,c,p,description],i)=>({names,c,p,description,i}));const $=id=>document.getElementById(id);const tr=k=>words[k][lang];let selected=2,query='',mode='music',flat=false,drift=false,zoom=1,yaw=-.12,pitch=.12,targetYaw=yaw,targetPitch=pitch,targetZoom=1,center=[0,0,0],targetCenter=[0,0,0],W=0,H=0,dpr=1,visible=[],hover=-1;const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=reduceMotion.matches, active=true;
reduceMotion.addEventListener('change',event=>{reduced=event.matches;if(reduced&&drift)$('drift').click()});
const GENRE_KEYS=["pop", "ballad", "classical_piano", "rock_metal", "hiphop_rap", "rnb_soul", "lofi_chill", "ambient_meditation", "jazz_blues", "edm_electronic", "acoustic_folk", "ost_soundtrack", "traditional"];
const cv=$('sky'),ctx=cv.getContext('2d');let seed=419;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const dust=Array.from({length:matchMedia('(max-width:820px)').matches?1500:3200},(_,i)=>{const r=.10+Math.sqrt(rand())*3.45,a=(rand()+rand()-1)*.48+(i%4)*Math.PI/2+r*1.48,spread=(rand()-.5)*.43;return {p:[Math.cos(a)*r+spread,Math.sin(a)*r*.64+spread*.55,(rand()-.5)*.72],r:i%43===0?2.1:.58+rand()*.92,a:.25+rand()*.60,c:i%7===0?'#d3a4ff':i%5===0?'#7fe0eb':'#d5e0fc'}});
const nebulaColors=['#965aff','#37aade','#36bc9f','#d5845d'];
const nebulaSprites=nebulaColors.map(color=>{
 const stamp=document.createElement('canvas');stamp.width=128;stamp.height=128;
 const paint=stamp.getContext('2d'),fade=paint.createRadialGradient(64,64,0,64,64,64);
 fade.addColorStop(0,color+'df');fade.addColorStop(.42,color+'65');fade.addColorStop(1,color+'00');
 paint.fillStyle=fade;paint.fillRect(0,0,128,128);return stamp;
});
const nebula=Array.from({length:94},(_,i)=>{
 const r=.08+Math.sqrt(rand())*3.1,arm=i%4,theta=arm*Math.PI/2+r*1.48+(rand()-.5)*.29;
 return {p:[Math.cos(theta)*r,Math.sin(theta)*r*.64,(rand()-.5)*.5],color:(arm+Math.floor(r))%4,radius:21+rand()*43,alpha:.12+rand()*.18};
});
function drawNebula(){
 ctx.globalCompositeOperation='screen';
 const n=Math.floor(nebula.length*Math.min(1,renderDetail+.18));
 for(let i=0;i<n;i++){
   const cloud=nebula[i],p=project(cloud.p);
   const size=cloud.radius*p.s*Math.sqrt(zoom);
   ctx.globalAlpha=cloud.alpha*glowScale;
   ctx.drawImage(nebulaSprites[cloud.color],p.x-size,p.y-size,size*2,size*2);
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
const halos=G.map(g=>Array.from({length:100},()=>{const a=rand()*6.283,r=Math.sqrt(rand())*.27;return {p:[g.p[0]+Math.cos(a)*r,g.p[1]+Math.sin(a)*r*.7,g.p[2]+(rand()-.5)*.29],r:.35+rand()*.95,a:.14+rand()*.59}}));
function resize(){const rect=cv.getBoundingClientRect();W=rect.width;H=rect.height;dpr=Math.min(devicePixelRatio||1,W<720?1.4:1.8);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}new ResizeObserver(resize).observe(cv);resize();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));const matches=g=>!query||g.names.some(n=>n.toLowerCase().includes(query))||TRACKS.some(t=>t.genre===GENRE_KEYS[g.i]&&t.name.toLowerCase().includes(query));function project(p){let x=p[0]-center[0],y=p[1]-center[1],z=p[2]-center[2];const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);const xx=x*cy-z*sy,zz=x*sy+z*cy,yy=y*cp-zz*sp,depth=y*sp+zz*cp;const perspective=flat?1:5/Math.max(.7,5+depth);const scale=Math.min(W/4.9,H/3.9)*zoom;return {x:W*.5+xx*scale*perspective,y:H*.51-yy*scale*perspective,z:depth,s:perspective};}
function dot(x,y,r,color,a=1){ctx.globalAlpha=a;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}
function glow(x,y,r,color,a){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.globalAlpha=1}
let lastRenderKey="";function draw(){if(!W||!H)return;const renderKey=[W,H,dpr,yaw.toFixed(4),pitch.toFixed(4),zoom.toFixed(4),...center.map(x=>x.toFixed(4)),flat,selected,hover,query,group,level,lang,starScale,glowScale,density,gpuOK,renderDetail,mode,journeyLine?.join(",")].join("|");if(renderKey===lastRenderKey)return;lastRenderKey=renderKey;ctx.clearRect(0,0,W,H);renderer?.draw({width:W,height:H,dpi:dpr,center,angle:[yaw,pitch],scale:Math.min(W/4.9,H/3.9)*zoom,flat,glow:glowScale,density,detail:renderDetail});if(!gpuOK){drawNebula();const n=Math.floor(dust.length*density*renderDetail);for(let i=0;i<n;i++){const s=dust[i],p=project(s.p);if(p.x<0||p.x>W||p.y<0||p.y>H)continue;const r=s.r*clamp(p.s,.6,1.5);ctx.fillStyle=s.c;ctx.globalAlpha=s.a*.72;ctx.fillRect(p.x-r/2,p.y-r/2,r,r);}ctx.globalAlpha=1;}
let stars=G.map(g=>({...g,q:project(g.p)})).sort((a,b)=>b.q.z-a.q.z);visible=[];for(const g of stars){const p=g.q,ok=matches(g),alpha=ok&&groupVisible(g.i)?(level==='system'&&g.i!==selected?.17:1):.09,active=g.i===selected;const rr=clamp((active?6.8:4.5)*p.s*starScale,3.5,17);if(p.x<-80||p.x>W+80||p.y<-80||p.y>H+80)continue;glow(p.x,p.y,clamp(42*p.s* Math.sqrt(zoom),24,100),g.c,alpha*(active?.23:.10)*glowScale);if(!gpuOK&&alpha>.1)for(const s of halos[g.i]){const q=project(s.p);dot(q.x,q.y,s.r*clamp(q.s,.6,1.5),g.c,s.a*alpha*.65)}dot(p.x,p.y,rr*2.7,g.c,.11*alpha);dot(p.x,p.y,rr,g.c,.95*alpha);dot(p.x,p.y,rr*.4,'#ffffff',.95*alpha);if(active||hover===g.i){ctx.strokeStyle=g.c;ctx.globalAlpha=alpha*.75;ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.arc(p.x,p.y,rr+10,0,6.283);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}visible.push({g,x:p.x,y:p.y,r:Math.max(18,rr+10)});}
// Stable depth-sorted point marks; label placement avoids overlap with previously placed text.
const rects=[];let labels=visible.slice().sort((a,b)=>(b.g.i===selected)-(a.g.i===selected)||(b.g.i===hover)-(a.g.i===hover));ctx.textAlign='center';ctx.textBaseline='top';for(const v of labels){if(!matches(v.g)||!groupVisible(v.g.i)||(level==='system'&&v.g.i!==selected))continue;const a=v.g.i===selected, h=v.g.i===hover;ctx.font=`${a?650:500} ${W<500?10:12}px system-ui`;const text=v.g.names[lang];let tw=ctx.measureText(text).width+10,yy=v.y+v.r+3;const rect={x:v.x-tw/2,y:yy,w:tw,h:17};if(!a&&!h&&(rect.x<2||rect.x+rect.w>W-2||rect.y>H-58||rects.some(r=>r.x<rect.x+rect.w&&r.x+r.w>rect.x&&r.y<rect.y+rect.h&&r.y+r.h>rect.y)))continue;rects.push(rect);ctx.fillStyle='#080d18bb';ctx.fillRect(rect.x,rect.y-2,rect.w,17);ctx.fillStyle=a?'#f3e5c7':v.g.c;ctx.fillText(text,v.x,yy)}
drawDeep();drawJourney();$('zoomRead').textContent=zoom.toFixed(1)+'×';$('angleRead').textContent=Math.round(yaw*180/Math.PI)%360+'°';}
let last=0, frameSamples=0, spent=0, fps=null, autoDetail=.82, renderDetail=.82, renderer, gpuName=null, canRestore=false;
function frame(t){
 const elapsed=t-last||16,dt=Math.min(40,elapsed);
 last=t;
 if(!active||document.hidden||!W||!H){requestAnimationFrame(frame);return}
 const moving = drift||journey||pointers.size||Math.abs(targetYaw-yaw)>.002||Math.abs(targetZoom-zoom)>.002||Math.abs(targetPitch-pitch)>.002;
 if(moving&&elapsed<500){frameSamples++;spent+=elapsed}
 if(frameSamples>=45){
   fps=Math.round(1000*frameSamples/spent);
   if(fps<37)autoDetail=Math.max(.38,autoDetail-.13);
   else if(fps>55)autoDetail=Math.min(1,autoDetail+.06);
   frameSamples=0;spent=0;
   updateMetrics();
 }
 const quality=$('quality').value;
 renderDetail=quality==='high'?1:quality==='low'?.4:Math.min(autoDetail,W<720?.68:1);
 if(drift&&!flat&&mode==='music'&&!reduced){targetYaw+=dt*.00017; if(t-driftAt>6500){driftAt=t;const visibleGenres=G.filter(g=>groupVisible(g.i)); if(visibleGenres.length){choose(visibleGenres[(visibleGenres.findIndex(g=>g.i===selected)+1)%visibleGenres.length].i,false);targetCenter=[...G[selected].p];targetZoom=1.55;}}}advanceJourney(t);const k=reduced?1:1-Math.exp(-dt/105);yaw+=(targetYaw-yaw)*k;pitch+=(targetPitch-pitch)*k;zoom+=(targetZoom-zoom)*k;center=center.map((x,i)=>x+(targetCenter[i]-x)*k);draw();requestAnimationFrame(frame)}requestAnimationFrame(frame);
function renderList(){const filtered=G.filter(g=>matches(g)&&groupVisible(g.i));$('count').textContent=filtered.length+' / 13';$('genreList').replaceChildren();if(!filtered.length){const p=document.createElement('p');p.className='muted';p.textContent=tr('empty');$('genreList').append(p);return}for(const g of filtered){const b=document.createElement('button');b.className='genre-item';b.style.setProperty('--star',g.c);b.setAttribute('aria-pressed',String(g.i===selected));b.dataset.genre=g.i;const dot=document.createElement('span');dot.className='dot';const name=document.createElement('span');name.textContent=g.names[lang];const num=document.createElement('span');num.className='num';num.textContent=String(g.i+1).padStart(2,'0');b.append(dot,name,num);b.addEventListener('click',()=>choose(g.i,true));$('genreList').append(b)}}
function details(){const g=G[selected];syncLibrary();syncLevel();$('orb').style.setProperty('--star',g.c);$('name').textContent=g.names[lang];$('subname').textContent=g.names[lang===2?0:2];$('desc').textContent=g.description[lang];$('announce').textContent=g.names[lang];for(const b of $('genreList').querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.genre===selected))}
function choose(i,fly=false){if(i!==selected){stopAudio();level='galaxy';}selected=i;details();if(fly)enterSystem();}
function focus(){if(mode!=='music')setMode('music');targetCenter=[...G[selected].p];targetZoom=flat?1.5:1.85;drift=false;$('drift').setAttribute('aria-pressed','false')}
function reset(){level='galaxy';stopJourney();syncLevel();targetCenter=[0,0,0];targetZoom=1;targetYaw=flat?0:-.12;targetPitch=flat?0:.12;drift=false;$('drift').setAttribute('aria-pressed','false')}
function setMode(m){mode=m; if(m==='data'){stopAudio();stopJourney();} $('music').setAttribute('aria-pressed',String(m==='music'));$('data').setAttribute('aria-pressed',String(m==='data'));$('dataNotice').hidden=m==='music';$('map').dataset.mode=m;for(const id of ['minus','plus','reset','drift','flat','focus','next'])$(id).disabled=m==='data';if(m==='data'){$('tip').hidden=true;drift=false;$('drift').setAttribute('aria-pressed','false')}else reset()}
function localize(){document.documentElement.lang=langs[lang];$('lang').value=langs[lang];document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t));$('search').placeholder=tr('search');renderList();details()}
$('lang').addEventListener('change',e=>{lang=langs.indexOf(e.target.value);try{localStorage.setItem('mhd.language',langs[lang])}catch{}localize();if(embedded)parent.postMessage({type:'mhd:sky-language',language:langs[lang]},location.origin)});$('search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderList()});$('search').addEventListener('keydown',e=>{if(e.key==='Enter'){const g=G.find(g=>matches(g)&&groupVisible(g.i));if(g)choose(g.i,true)}});$('music').onclick=()=>setMode('music');$('data').onclick=()=>setMode('data');$('backMusic').onclick=()=>setMode('music');$('focus').onclick=focus;$('next').onclick=()=>{const list=G.filter(g=>matches(g)&&groupVisible(g.i));if(list.length)choose(list[(list.findIndex(g=>g.i===selected)+1)%list.length].i,true)};$('reset').onclick=reset;$('drift').onclick=()=>{if(reduced&&!drift){toast(tr('reduceHint'));return}drift=!drift;driftAt=performance.now();level='galaxy';syncLevel();stopJourney();$('drift').setAttribute('aria-pressed',String(drift));if(drift&&flat){flat=false;$('flat').setAttribute('aria-pressed','false')}};$('flat').onclick=()=>{flat=!flat;$('flat').setAttribute('aria-pressed',String(flat));reset()};const changeZoom=delta=>{targetZoom=clamp(targetZoom*delta,.65,3.4)};$('plus').onclick=()=>changeZoom(1.22);$('minus').onclick=()=>changeZoom(1/1.22);
cv.addEventListener('wheel',e=>{if(mode!=='music')return;e.preventDefault();changeZoom(Math.exp(-e.deltaY*.0015))},{passive:false});let pointers=new Map(),moved=false,pinch=0,start={x:0,y:0};const distance=()=>{const [a,b]=[...pointers.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0};const hit=(x,y)=>visible.filter(v=>matches(v.g)&&groupVisible(v.g.i)&&Math.hypot(v.x-x,v.y-y)<v.r).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
cv.addEventListener('pointerdown',e=>{if(mode!=='music')return;stopJourney();cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1){start={x:e.clientX,y:e.clientY};moved=false}else{pinch=distance();moved=true}drift=false;$('drift').setAttribute('aria-pressed','false');cv.classList.add('drag');$('tip').hidden=true});
cv.addEventListener('pointermove',e=>{const old=pointers.get(e.pointerId);if(old){pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size>1){const d=distance();if(pinch>0)changeZoom(d/pinch);pinch=d;moved=true;return}const dx=e.clientX-old.x,dy=e.clientY-old.y;if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>5)moved=true;if(moved){if(flat||e.shiftKey){const s=Math.min(W/4.9,H/3.9)*targetZoom;targetCenter[0]-=dx/s;targetCenter[1]+=dy/s}else{targetYaw+=dx*.006;targetPitch=clamp(targetPitch+dy*.006,-1.45,1.45)}}return}if(mode!=='music')return;const rect=cv.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top,v=hit(x,y);hover=v?v.g.i:-1;$('tip').hidden=!v;if(v){$('tip').textContent=v.g.names[lang]; if(hoverAudio&&lastHover!==v.g.i&&level==='galaxy'){lastHover=v.g.i;choose(v.g.i,false);playTrack(0);}$('tip').style.left=clamp(x+12,4,W-180)+'px';$('tip').style.top=clamp(y-39,45,H-55)+'px'}});
function release(e){if(!pointers.has(e.pointerId))return;const isLast=pointers.size===1;pointers.delete(e.pointerId);if(isLast){cv.classList.remove('drag');if(!moved&&e.type==='pointerup'){const rect=cv.getBoundingClientRect(),v=hit(e.clientX-rect.left,e.clientY-rect.top);if(level==='system'&&pickTrack(e.clientX-rect.left,e.clientY-rect.top))return;if(v){choose(v.g.i,false);enterSystem()}}}else moved=true;pinch=distance()}cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);cv.addEventListener('pointerleave',()=>{hover=-1;lastHover=-1;$('tip').hidden=true});cv.addEventListener('dblclick',e=>{if(mode!=='music')return;const r=cv.getBoundingClientRect(),v=hit(e.clientX-r.left,e.clientY-r.top);if(v){choose(v.g.i,true);enterSystem()}});
cv.addEventListener('keydown',e=>{if(mode!=='music')return;let handled=true;switch(e.key){case'ArrowLeft':targetYaw-=.15;break;case'ArrowRight':targetYaw+=.15;break;case'ArrowUp':targetPitch=clamp(targetPitch-.12,-1.45,1.45);break;case'ArrowDown':targetPitch=clamp(targetPitch+.12,-1.45,1.45);break;case'+':case'=':changeZoom(1.2);break;case'-':changeZoom(1/1.2);break;case'Enter':focus();break;case'Home':reset();break;default:handled=false}if(handled)e.preventDefault()});
// V2: independently authored GPU point cloud + the V1 accessible canvas overlay.
let level='galaxy', starScale=1,glowScale=1,density=1,group='all',gpuOK=false,driftAt=0;
let deepHits=[],journey=null,journeyLine=null,hoverAudio=false,lastHover=-1,trackIndex=0,libraryGenre=-1;
const groups=['voice','voice','instrument','beat','beat','voice','instrument','instrument','instrument','beat','heritage','instrument','heritage'];
const groupVisible=i=>group==='all'||groups[i]===group;
const audio=$('audioPlayer');audio.volume=.20;
const currentTracks=()=>TRACKS.filter(t=>t.genre===GENRE_KEYS[selected]);
function stopAudio(){audio.pause()}
function setTrack(index,play=false){
 const list=currentTracks();
 if(!list.length)return;
 trackIndex=(index+list.length)%list.length;
 const track=list[trackIndex];
 if(play){
   const url=new URL(track.file,import.meta.url).href;
   if(audio.src!==url){stopAudio();audio.src=url;audio.load()}
   audio.play().catch(()=>toast(tr('audioError')));
 }
 renderTracks();
}
function playTrack(index){if(mode==='music'&&active)setTrack(index,true)}
function renderTracks(){
 const list=currentTracks(),track=list[trackIndex];
 $('audioNotice').textContent=tr(list.length?'privateAudio':'audioNote');
 const audioStatus=document.querySelector('[data-t="audio"]')?.nextElementSibling;
 if(audioStatus)audioStatus.textContent=tr(list.length?'privateOnly':'noAudio');
 audio.hidden=!list.length;
 document.querySelector('.transport').hidden=!list.length;
 document.querySelector('.volume-control').hidden=!list.length;
 $('trackDetails').hidden=!track;
 if(track){
   const title=make('strong',track.name);
   const meta=make('p',G[selected].names[lang]+' · '+track.bpm+' BPM · '+track.seconds.toFixed(2)+' s');
   $('trackDetails').replaceChildren(title,meta,make('p',tr('provenance')),make('p',tr('privateAudio')));
 }
 $('trackList').replaceChildren(...list.map((item,i)=>{
   const button=make('button',item.name);
   button.type='button';button.className='track';button.dataset.track=String(i);
   button.setAttribute('aria-pressed',String(i===trackIndex));
   button.onclick=()=>{if(i===trackIndex&&!audio.paused)stopAudio();else playTrack(i)};
   return button;
 }));
}
function syncLibrary(){if(libraryGenre!==selected){stopAudio();audio.removeAttribute('src');audio.load();libraryGenre=selected;trackIndex=0;setTrack(0,false)}else renderTracks()}
audio.addEventListener('play',renderTracks);audio.addEventListener('pause',renderTracks);audio.addEventListener('ended',()=>{if(!audio.loop)renderTracks()});$('prevTrack').onclick=()=>playTrack(trackIndex-1);$('nextTrack').onclick=()=>playTrack(trackIndex+1);$('repeat').onclick=()=>{audio.loop=!audio.loop;$('repeat').setAttribute('aria-pressed',String(audio.loop))};$('mute').onclick=()=>{audio.muted=!audio.muted;$('mute').setAttribute('aria-pressed',String(audio.muted))};$('hoverPlay').onclick=()=>{hoverAudio=!hoverAudio;$('hoverPlay').setAttribute('aria-pressed',String(hoverAudio));if(!hoverAudio)stopAudio()};window.addEventListener('pagehide',stopAudio);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio()});
$('volume').oninput=()=>{audio.volume=Number($('volume').value);};
audio.addEventListener('volumechange',()=>{
 $('volume').value=String(audio.volume);
 $('mute').setAttribute('aria-pressed',String(audio.muted));
});
function syncLevel(){$('levelName').textContent=level==='system'?G[selected].names[lang]:'';$('enterSystem').setAttribute('aria-pressed',String(level==='system'));$('backGalaxy').setAttribute('aria-pressed',String(level==='galaxy'));}
function enterSystem(){if(!publicRelease)refreshRelease();if(mode!=='music')setMode('music');stopJourney();level='system';targetCenter=[...G[selected].p];targetZoom=2.6;drift=false;$('drift').setAttribute('aria-pressed','false');syncLevel()}
$('enterSystem').onclick=enterSystem;$('backGalaxy').onclick=reset;
function drawDeep(){deepHits=[];if(level!=='system'||mode!=='music')return;const g=G[selected],p=project(g.p),r=Math.max(40,Math.min(104,Math.min(W,H)*.18));ctx.strokeStyle=g.c;ctx.globalAlpha=.55;ctx.setLineDash([2,5]);ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.53,-.30,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
const tracks=currentTracks();for(let i=0;i<tracks.length;i++){const a=Math.PI*i+.25;const dx=Math.cos(a)*r,dy=Math.sin(a)*r*.53;const x=p.x+dx*Math.cos(-.30)-dy*Math.sin(-.30),y=p.y+dx*Math.sin(-.30)+dy*Math.cos(-.30);glow(x,y,29,g.c,.38*glowScale);dot(x,y,7,g.c);dot(x,y,2.8,'#ffffff');ctx.font='600 12px system-ui';ctx.textAlign='center';ctx.textBaseline='top';const w=ctx.measureText(tracks[i].name).width+18;ctx.fillStyle='#0c1424ee';ctx.fillRect(x-w/2,y+13,w,20);ctx.fillStyle='#f3e5c7';ctx.fillText(tracks[i].name,x,y+16);deepHits.push({x,y,i,r:23})}
ctx.font='500 11px system-ui';ctx.textAlign='center';ctx.fillStyle='#a7bbd8';ctx.fillText(tr('systemHint'),p.x,Math.min(H-65,p.y+r+28));}
function pickTrack(x,y){const t=deepHits.find(t=>Math.hypot(t.x-x,t.y-y)<t.r);if(!t)return false;playTrack(t.i);return true}
function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3000)}
function panel(id,toggle){const open=$(id).hidden;for(const [i,b] of [['settings','settingsToggle'],['journeyBox','journeyToggle']]){$(i).hidden=true;$(b).setAttribute('aria-expanded','false')}$(id).hidden=!open;$(toggle).setAttribute('aria-expanded',String(open))}
$('settingsToggle').onclick=()=>panel('settings','settingsToggle');$('journeyToggle').onclick=()=>panel('journeyBox','journeyToggle');$('closeSettings').onclick=()=>{$('settings').hidden=true;$('settingsToggle').setAttribute('aria-expanded','false')};
for(const [id,fn] of [['starSize',v=>starScale=v],['glowSize',v=>glowScale=v],['density',v=>density=v]])$(id).oninput=e=>fn(+e.target.value);
$('resetDesign').onclick=()=>{starScale=glowScale=density=1;for(const id of ['starSize','glowSize','density'])$(id).value=1;group='all';renderGroups();renderList()};
function renderGroups(){$('groupFilter').replaceChildren(...['all','voice','beat','instrument','heritage'].map(k=>{const b=document.createElement('button');b.textContent=tr(k);b.type='button';b.dataset.group=k;b.setAttribute('aria-pressed',String(group===k));b.onclick=()=>{group=k;renderGroups();renderList();if(!groupVisible(selected)){const next=G.find(g=>groupVisible(g.i));if(next)choose(next.i,false)}};return b}))}
function fillJourney(){for(const [id,def] of [['fromStar',selected],['toStar',(selected+1)%G.length]]){const el=$(id),old=el.options.length?el.value:String(def);el.replaceChildren(...G.map(g=>{const opt=document.createElement('option');opt.value=g.i;opt.textContent=g.names[lang];return opt}));el.value=old}}
function stopJourney(){journey=null;journeyLine=null;$('journeyProgress').textContent=''}
$('startJourney').onclick=()=>{const a=+$('fromStar').value,b=+$('toStar').value;if(a===b){toast(tr('same'));return}if(mode!=='music')setMode('music');level='galaxy';drift=false;$('drift').setAttribute('aria-pressed','false');group='all';renderGroups();renderList();choose(a,false);targetCenter=[...G[a].p];targetZoom=1.65;journey={a,b,t:performance.now(),duration:reduced?150:4600};journeyLine=[a,b];$('journeyProgress').textContent=tr('flight')+' · '+G[a].names[lang]+' → '+G[b].names[lang];syncLevel()};$('stopJourney').onclick=stopJourney;
function advanceJourney(t){if(!journey)return;const {a,b,duration}=journey,u=clamp((t-journey.t)/duration,0,1),v=u*u*(3-2*u);targetCenter=G[a].p.map((x,i)=>x+(G[b].p[i]-x)*v);targetZoom=1.65-.45*Math.sin(Math.PI*u);if(u===1){choose(b,false);targetCenter=[...G[b].p];targetZoom=1.85;journey=null;$('journeyProgress').textContent=tr('arrived')+' · '+G[b].names[lang]}}
function drawJourney(){if(!journeyLine||mode!=='music')return;const [a,b]=journeyLine.map(i=>project(G[i].p));ctx.strokeStyle='#e5d0a6';ctx.lineWidth=1.4;ctx.globalAlpha=.68;ctx.setLineDash([4,7]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
const map=$('map');
function setExpanded(value){
 map.classList.toggle('viewport-expanded',value);
 document.documentElement.classList.toggle('sky-expanded',value);
 $('fullscreen').setAttribute('aria-pressed',String(value||Boolean(document.fullscreenElement)));
 if(embedded)parent.postMessage({type:'mhd:sky-expanded',expanded:value},location.origin);
}
$('fullscreen').onclick=async()=>{
 if(map.classList.contains('viewport-expanded')){setExpanded(false);return}
 try{
   if(document.fullscreenElement){await document.exitFullscreen();return}
   if(!document.fullscreenEnabled)throw Error('Fullscreen API unavailable');
   await map.requestFullscreen();
 }catch{setExpanded(true)}
};
document.addEventListener('fullscreenchange',()=>setExpanded(false));
window.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&map.classList.contains('viewport-expanded'))setExpanded(false);
});
const oldLocalize=localize;localize=function(){oldLocalize();renderGroups();fillJourney();syncLevel();renderTracks()};
cv.addEventListener('keydown',e=>{if(e.key==='Escape'&&mode==='music'){reset();e.preventDefault()}if(e.key.toLowerCase()==='m')$('mute').click();if(e.key.toLowerCase()==='f')$('fullscreen').click();if(e.code==='Space'){e.preventDefault();if(audio.paused)playTrack(trackIndex);else audio.pause()}});
// The GPU draws background light; accessible genre picking remains on Canvas.
function updateMetrics(){
 if(!params.has('diagnostics'))return;
 $('rendererMetrics').textContent=[gpuOK?'WebGL':'Canvas',gpuName,fps===null?null:fps+' FPS during motion',
   'detail '+Math.round(renderDetail*100)+'%'].filter(Boolean).join(' · ');
 $('testContext').disabled=!gpuOK||!canRestore;
}
renderer=galaxyRenderer($('gpu'),G,(ok,name,restorable)=>{
 gpuOK=ok;gpuName=name;canRestore=restorable;lastRenderKey='';
 $('gpu').hidden=!ok;
 $('engine').textContent=ok?'WEBGL + CANVAS':'CANVAS FALLBACK';
 $('engine').dataset.engine=ok?'webgl':'canvas';
 updateMetrics();
},params.has('canvas'));
$('rendererDiagnostics').hidden=!params.has('diagnostics');
$('testContext').onclick=()=>renderer.testRestore();

// V2.1 public aggregate layer; no raw rows, no credentials, no writes.
Object.assign(words,{
 home:["홈", "Trang chủ", "Home", "首页", "Нүүр"],
 survey:["설문", "Khảo sát", "Survey", "问卷", "Асуулга"],
 story:["데이터 스토리", "Câu chuyện dữ liệu", "Data Story", "数据故事", "Өгөгдлийн түүх"],
 admin:["관리자", "Quản trị", "Private Admin", "管理入口", "Админ"],
 galaxyView:["은하 보기", "Xem thiên hà", "Galaxy View", "星系视图", "Галактик"],
 precisionView:["정밀 비교", "So sánh chính xác", "Precision View", "精确比较", "Нарийн харьцуулалт"],
 quality:["렌더링 품질", "Chất lượng đồ họa", "Rendering quality", "渲染质量", "Дүрслэх чанар"],
 automatic:["자동", "Tự động", "Auto", "自动", "Автомат"],
 low:["낮음", "Thấp", "Low", "低", "Бага"],
 high:["높음", "Cao", "High", "高", "Өндөр"],
 volume:["음량", "Âm lượng", "Volume", "音量", "Дууны хэмжээ"],
 otherMeasures:["스트레스·청취 시간·상관계수", "Stress, thời lượng nghe và tương quan", "Stress, listening time and correlation", "压力、收听时间及相关性", "Стресс, сонсох хугацаа, хамаарал"],
 areaNote:["원 면적은 공개 비율에 비례합니다. 고정 화면 척도를 쓰며 0%로 반올림된 항목은 < 5%로 표시합니다.", "Diện tích đĩa tỷ lệ với tỷ trọng công bố. Thang đo cố định theo màn hình; nhóm làm tròn về 0% được ghi < 5%.", "Disk area follows published share on a fixed screen scale. Shares rounded to zero are listed as < 5%.", "圆盘面积按固定屏幕比例表示公开占比。舍入为零的占比显示为 < 5%。", "Дугуйн талбай нийтэлсэн хувьтай харьцаатай. Тэг рүү тоймлосон утгыг < 5% гэж харуулна."],
 noGenreShare:["개별 장르 비율 미공개", "Chưa công bố tỷ trọng riêng", "Individual genre share unavailable", "未公开该类型的单独占比", "Төрлийн тусгай хувь нийтлэгдээгүй"],
 provenance:["출처: Phase 9 절차적 합성", "Nguồn: nhạc tổng hợp theo thuật toán Phase 9", "Source: Phase 9 procedural synthesis", "来源：Phase 9 程序合成", "Эх үүсвэр: Phase 9 алгоритмын синтез"],
 privateAudio:["비공개 검토 전용 · 공개 배포 권리 확인 대기", "Chỉ dùng để duyệt riêng · đang chờ xác nhận quyền công bố", "Private review only · public redistribution pending", "仅供私下审核 · 待确认公开发行权", "Зөвхөн хувийн хяналт · нийтлэх эрх хүлээгдэж байна"],
 privateOnly:["비공개 검토 전용", "Chỉ duyệt riêng", "Private review only", "仅供私下审核", "Зөвхөн хувийн хяналт"],
 reduceHint:["동작 줄이기 설정으로 자동 이동이 꺼졌습니다.", "Drift đang tắt theo cài đặt giảm chuyển động.", "Drift is disabled by the reduced-motion preference.", "按减少动态效果的设置停用漫游。", "Хөдөлгөөн багасгах тохиргоогоор автомат аялал идэвхгүй."],

 backExplore:['탐색으로','Về Explore','Back to Explore','返回探索','Судлах руу буцах'],
 preview:['개발 미리보기','Preview phát triển','Development preview','开发预览','Хөгжүүлэлтийн урьдчилсан харагдац'],
 refresh:['새로 고침','Làm mới','Refresh','刷新','Шинэчлэх'],
 pendingTitle:['공개 집계','Dữ liệu tổng hợp công khai','Published aggregates','公开汇总','Нийтэлсэн нэгтгэл'],
 pending:['공개 장르 비율을 은하 또는 막대로 비교합니다.','So sánh tỷ trọng công bố bằng thiên hà hoặc thanh 2D.','Compare published genre shares in the galaxy or with 2D bars.','通过星图或二维条形图比较公开类型占比。','Нийтэлсэн төрлийн хувийг галактик эсвэл 2D баганаар харьцуулна.'],
 audioNote:['음원 공개 승인 대기 중입니다.','Âm thanh đang chờ xác nhận quyền công bố.','Audio publication approval is pending.','音频正在等待公开授权。','Аудио нийтлэх зөвшөөрөл хүлээгдэж байна.'],
 note:['별의 위치·거리·입자는 시각적 배치입니다. 데이터 모드는 승인된 공개 집계만 읽습니다.','Vị trí, khoảng cách và bụi sao là bố cục nghệ thuật. Data Universe chỉ đọc thống kê công khai được duyệt.','Star positions, distances and particles are editorial. Data Universe reads approved public aggregates only.','星星位置、距离和粒子为艺术布局。数据模式仅读取获准的公开汇总。','Одны байрлал, зай, тоос нь дүрслэлийн зохиомж. Өгөгдлийн горим зөвхөн батлагдсан нийтэлсэн нэгтгэлийг уншина.']
});
let publicRelease=null,releaseState='loading',refreshPending=false,releaseTime=null,dataLayout='galaxy';
const rt=key=>releaseText[key][lang];
function make(tag,text){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node}
function renderRelease(){
 $('researchStatus').textContent=rt(releaseState);
 $('researchStatus').dataset.state=releaseState;
 const currentKey=GENRE_KEYS[selected];
 const share=publicRelease?.genres.find(row=>row.key===currentKey)?.percent;
 const b=document.querySelector('.detail .fact-row b');
 if(b)b.textContent=Number.isFinite(share)?(share===0?'< 5%':'≈ '+share+'%'):publicRelease?.ready?tr('noGenreShare'):rt(releaseState);
 $('researchChart').replaceChildren();
 if(publicRelease?.ready)$('researchChart').append(researchContent({
   release:publicRelease,received:releaseTime,layout:dataLayout,language:langs[lang],index:lang,t:tr,
 }));
}
async function refreshRelease(){
 if(refreshPending)return;
 refreshPending=true;$('refreshData').disabled=true;
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),12000);
 try{
   const result=await fetchPublicSummary(abort.signal);
   if(new Set(result.genres.map(row=>row.key)).size!==result.genres.length)throw Error('duplicate genre');
   if(!result.ready&&(result.genres.length||result.stress.length||result.minutes.length||result.correlation!==null))throw Error('unreleased values');
   publicRelease=result;releaseTime=new Date();releaseState=result.ready?'note':'insufficient';
 }catch{releaseState=publicRelease?'stale':'unavailable'}
 finally{clearTimeout(timer);refreshPending=false;$('refreshData').disabled=false;renderRelease()}
}
const baseMode=setMode;
setMode=function(value){baseMode(value);if(value==='data'){renderRelease();if(!publicRelease)refreshRelease()}};
const baseDetails=details;
details=function(){baseDetails();renderRelease()};
const prevLocal=localize;
localize=function(){prevLocal();renderRelease()};
function setDataLayout(layout){
 dataLayout=layout;
 $('dataGalaxy').setAttribute('aria-pressed',String(layout==='galaxy'));
 $('dataPrecision').setAttribute('aria-pressed',String(layout==='precision'));
 renderRelease();
}
$('dataGalaxy').onclick=()=>setDataLayout('galaxy');
$('dataPrecision').onclick=()=>setDataLayout('precision');
$('refreshData').onclick=refreshRelease;
if(embedded){
 const reportHeight=()=>{if(!document.fullscreenElement)parent.postMessage({type:'mhd:sky-height',height:document.querySelector('main').scrollHeight},location.origin)};
 new ResizeObserver(reportHeight).observe(document.querySelector('main'));
 window.addEventListener('message',event=>{
   if(event.origin!==location.origin||event.source!==parent)return;
   if(event.data?.type==='mhd:sky-language'&&langs.includes(event.data.language)&&langs[lang]!==event.data.language){
     lang=langs.indexOf(event.data.language);localize();
   }
   if(event.data?.type==='mhd:sky-visible'){
     active=event.data.visible===true;
     if(!active){stopAudio();setExpanded(false);}
     else reportHeight();
   }
 });
}
localize();syncLibrary();syncLevel();renderRelease();if(!embedded)refreshRelease();
setInterval(()=>{if(mode==='data'&&active&&!document.hidden)refreshRelease()},300000);
