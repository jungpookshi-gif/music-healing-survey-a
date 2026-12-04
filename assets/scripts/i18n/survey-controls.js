import {UX12B} from '../components/survey-settings.js';

export function viewTitle(view) {
  return view === 'story'
    ? UX12B.text('데이터 스토리','Câu chuyện dữ liệu','Data Story','数据故事','Өгөгдлийн түүх')
    : UX12B.text('음악 탐색','Khám phá','Explore','探索','Судлах');
}

export function messages(key) {
  const message = {
    preview: ['미리보기 완료. 응답은 저장되지 않았습니다.','Đã hoàn tất bản xem trước. Câu trả lời không được lưu.','Preview complete. Your answers were not saved.','预览完成。答案未被保存。','Урьдчилан харах горим дууслаа. Хариултыг хадгалаагүй.'],
    previewAction: ['미리보기 완료','Hoàn tất xem trước','Finish preview','完成预览','Урьдчилан харахыг дуусгах'],
    previewNotice: ['검토용 미리보기입니다. 응답은 저장되지 않습니다.','Đây là bản xem trước để duyệt. Câu trả lời không được lưu.','This is a review preview. Answers will not be saved.','这是供审核的预览。答案不会被保存。','Энэ нь хянахад зориулсан урьдчилан харах хувилбар. Хариултыг хадгалахгүй.'],
    unavailable: ['연결을 확인한 뒤 다시 시도해 주세요.','Hãy thử lại khi kết nối ổn định.','Try again when the connection is available.','请检查连接后重试。','Холболтыг шалгаад дахин оролдоно уу.'],
    retry: ['저장 확인이 지연되고 있습니다. 이 화면에서 다시 제출해 주세요.','Chưa xác nhận được đã lưu. Hãy gửi lại ngay trên màn hình này.','Storage is unconfirmed. Retry from this screen to keep the same response ID.','尚未确认保存。请在此页面重试，以保留同一回答编号。','Хадгалсан эсэх тодорхойгүй. Энэ дэлгэцээс дахин оролдоно уу.'],
    disabled: ['현재 응답을 저장할 수 없습니다.','Hiện chưa thể lưu phản hồi.','Responses cannot be stored at the moment.','目前无法保存回答。','Одоогоор хариулт хадгалах боломжгүй.'],
    stored: ['응답이 연구용으로 저장되었습니다.','Phản hồi đã được lưu cho nghiên cứu.','Your response was saved for research.','回答已保存用于研究。','Хариултыг судалгаанд хадгаллаа.']
  }[key];
  return UX12B.text(...message);
}
