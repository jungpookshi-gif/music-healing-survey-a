import {deviceContext,probeContext} from './graphics-probe.js';
import {fetchPublicSummary} from '../../../assets/scripts/api/public-summary.js';
import {languages} from '../../../assets/scripts/i18n/languages.js';

const copy = {
 heading:['그래픽 및 공개 API 진단','Chẩn đoán đồ họa và API công khai','Graphics and public API diagnostics','图形和公开 API 检查','Дүрслэл ба нээлттэй API шалгалт'],
 instructions:['별지도의 진단 영역에서 WebGL 상태를 확인하고 4초 측정을 실행하세요.','Xem trạng thái WebGL và chạy phép đo 4 giây trong bản đồ sao.','Check the renderer and run the 4-second measurement in the sky.','在星图中检查渲染器并运行 4 秒测量。','Оддын зурагт дүрслэгчийг шалгаж, 4 секундын хэмжилт хийнэ үү.'],
 full:['독립 진단 열기','Mở trang đo riêng','Open full-size diagnostics','打开完整诊断','Бүтэн дэлгэцээр шалгах'],
 fallback:['Canvas 강제 실행','Bắt buộc Canvas','Force Canvas','强制使用 Canvas','Canvas ашиглах'],
 api:['운영 공개 API','API công khai production','Production public API','正式公开 API','Үйлдвэрлэлийн нээлттэй API'],
 browser:['브라우저 및 그래픽 컨텍스트','Trình duyệt và ngữ cảnh đồ họa','Browser and graphics contexts','浏览器和图形上下文','Хөтөч ба графикийн контекст'],
 runGraphics:['WebGL 1 / 2 검사 실행','Kiểm tra WebGL 1 và 2','Test WebGL 1 and 2','检查 WebGL 1 和 2','WebGL 1 ба 2 шалгах'],
 interaction:['상호작용 측정','Kiểm tra thao tác','Interaction checks','交互检查','Харилцан үйлдлийг шалгах'],
 read:['실제 응답 확인','Kiểm tra phản hồi thật','Check live response','检查实际响应','Бодит хариу шалгах'],
};
const select=document.getElementById('language'), frame=document.querySelector('iframe');
const send=()=>frame.contentWindow?.postMessage({type:'mhd:sky-language',language:select.value},location.origin);
function change(){
 const index=Math.max(0,languages.indexOf(select.value));
 document.documentElement.lang=select.value;
 document.querySelectorAll('[data-label]').forEach(node=>{node.textContent=copy[node.dataset.label][index];});
 send();
}
try{select.value=localStorage.getItem('mhd.language')||'ko';if(!select.value)select.value='ko';}catch{}
select.onchange=()=>{try{localStorage.setItem('mhd.language',select.value);}catch{}change();};
window.addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
 if(event.data?.type==='mhd:sky-height'&&Number.isFinite(event.data.height))
    frame.style.height=Math.max(560,Math.min(2800,event.data.height+2))+'px';
 if(event.data?.type==='mhd:sky-diagnostics')document.getElementById('interaction-result').textContent=JSON.stringify(event.data.metrics,null,2);
 if(event.data?.type==='mhd:sky-expanded')frame.classList.toggle('expanded-frame',event.data.expanded===true);
});
frame.addEventListener('load',send);
change();
const readButton=document.getElementById('read');
readButton.onclick=async event=>{
 const button=event.currentTarget, output=document.getElementById('api-result');
 button.disabled=true;output.textContent='…';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 let transport;
 try{
   const published=await fetchPublicSummary(controller.signal,metadata=>{transport=metadata;});
   output.textContent=JSON.stringify({transport,schemaValidation:'PASS',published},null,2);
 }catch(error){
   output.textContent=JSON.stringify({transport,status:'error',message:error.message},null,2);
 }finally{clearTimeout(timer);button.disabled=false;}
};

readButton.disabled=false;
const graphics=document.getElementById('run-graphics'), graphicsResult=document.getElementById('graphics-result');
graphicsResult.textContent=JSON.stringify(deviceContext(),null,2);
graphics.disabled=false;
graphics.onclick=async()=>{
 graphics.disabled=true;
 graphicsResult.textContent='…';
 try{
   const webgl1=await probeContext('webgl',{loss:true});
   const webgl2=await probeContext('webgl2',{loss:true});
   graphicsResult.textContent=JSON.stringify({...deviceContext(),webgl1,webgl2},null,2);
 }finally{graphics.disabled=false;}
};

fetch('../build-info.json',{cache:'no-store'}).then(response=>response.ok?response.json():null)
 .then(info=>{
   if(info&&/^[0-9a-f]{40}$/.test(info.commit)){
     const link=document.createElement('a');
     link.href='https://github.com/jungpookshi-gif/music-healing-survey-a/commit/'+info.commit;
     link.textContent=info.branch+' · '+info.commit.slice(0,12);
     document.getElementById('build-id').append(link);
   }
 }).catch(()=>{});
