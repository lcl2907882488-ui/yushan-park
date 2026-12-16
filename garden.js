'use strict';
const garden=$('#garden'),stage3d=$('#gardenCanvas'),loading3d=$('#gardenLoading');
let gardenView=0,engine=null,bundle=null,loadingModel=false,failed3d=false;
const viewButtons=Array.from({length:5},(_,i)=>{
 const b=document.createElement('button');b.onclick=()=>setGardenView(i);
 $('#gardenViews').append(b);return b
});
function gardenLabels(){
 $('#gardenEnter span').textContent=L('三维游园','3D tour');
 $('#gardenHere span').textContent=L('三维看这里','View in 3D');
 $('#gardenTitle').textContent=L('三维游园','3D tour');
 $('#gardenBack').textContent='‹ '+(mode==='walk'?L('四景','Park'):L('首页','Home'));
 $('#gardenViews').setAttribute('aria-label',L('切换视角','Viewpoints'));
 for(const [id,label] of [['closer',L('放大','Zoom in')],['farther',L('缩小','Zoom out')],['restore',L('重置视角','Reset view')]]){
  const b=$('#'+id);b.title=label;b.setAttribute('aria-label',label)
 }
 stage3d.setAttribute('aria-label',L('三维园景，方向键切换视角，加减键缩放','3D park. Arrow keys switch views. Plus or minus to zoom.'));
 viewButtons.forEach((b,i)=>{
  b.textContent=i?places[i-1].phase:L('全园','All');
  b.setAttribute('aria-current',String(i===gardenView))
 });
 $('#gardenInfo h3').textContent=gardenView?places[gardenView-1].title:L('一面之缘','A Bowl in Yushan');
 $('#renderView').textContent=L('看四景图','Park images')+' ›';
 $('#gardenHint').textContent=L('拖动旋转 · 双指或滚轮缩放','Drag to orbit · Pinch or scroll to zoom');
 $('#gardenVersion').textContent=L('模型 V9 · 四景图 V9.2','Model V9 · Images V9.2');
 loading3d.textContent=failed3d?L('三维暂不可用，可查看四景图','3D unavailable. View park images instead.'):L('正在载入园景…','Loading garden…');
 if(failed3d){
  const b=document.createElement('button');b.textContent=L('重试','Try again');b.onclick=loadGarden;loading3d.append(b)
 }
}
function setGardenView(i,instant=false){
 gardenView=i;gardenLabels();engine?.go(i,instant);
 if(history.state?.yu==='3d')try{history.replaceState({...history.state,view:i},'')}catch{}
 if(failed3d)stage3d.style.backgroundImage='url("'+media(i?places[i-1].file:'garden','webp')+'")';
}
function gardenFailed(){
 engine?.dispose();engine=null;bundle=null;failed3d=true;
 garden.classList.remove('ready');garden.classList.add('fallback');setGardenView(gardenView)
}
async function modelBytes(){
 if(!window.yuFast||typeof DecompressionStream==='undefined')return media('courtyard','glb');
 const {model,bytes}=window.yuFast;
 const download=async()=>{
  const response=await fetch(model,{priority:'high'});
  if(!response.ok||!response.body)throw Error('Model download '+response.status);
  let received=0;
  const progress=new TransformStream({transform(block,controller){
   received+=block.length;
   loading3d.textContent=L('正在载入园景 ','Loading garden ')+Math.min(99,Math.round(received/bytes*100))+'%';
   controller.enqueue(block)
  }});
  const data=await new Response(response.body.pipeThrough(progress).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  if(data.byteLength!==window.yuFast.rawBytes)throw Error('Incomplete model');
  return data
 };
 try{
  const data=await download();
  loading3d.textContent=L('正在绘制园景…','Drawing garden…');
  return data
 }catch{return media('courtyard','glb')}
}
async function loadGarden(){
 if(engine||loadingModel)return;
 loadingModel=true;failed3d=false;garden.classList.remove('fallback');stage3d.style.backgroundImage='';gardenLabels();
 try{
  const data=modelBytes();
  if(!window.createGarden){
   bundle??=new Promise((ok,fail)=>{
    const s=document.createElement('script');s.src='vendor/garden.js';s.onload=ok;s.onerror=fail;document.head.append(s)
   });
   await bundle
  }
  const source=await data;
  if(!garden.open)return;
  engine=await window.createGarden(stage3d,source,gardenFailed);
  if(!garden.open){engine.dispose();engine=null;return}
  engine.go(gardenView,true);garden.classList.add('ready')
 }catch(error){console.warn('Garden unavailable',error);gardenFailed()}
 finally{loadingModel=false}
}
function openGarden(i){
 stopHint();garden.showModal();syncNav();setGardenView(i,true);loadGarden()
}
$('#gardenEnter').onclick=()=>openGarden(0);
$('#gardenHere').onclick=()=>openGarden(page+1);
$('#gardenBack').onclick=()=>leave();
garden.addEventListener('cancel',e=>{e.preventDefault();leave()});
garden.addEventListener('close',()=>{if(!garden.open)resetHint()});
$('#restore').onclick=()=>setGardenView(gardenView);
$('#closer').onclick=()=>engine?.zoom(.78);
$('#farther').onclick=()=>engine?.zoom(1.28);
garden.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setGardenView((gardenView+(e.key==='ArrowRight'?1:4))%5)}
 if(e.key==='+'||e.key==='=')engine?.zoom(.78);
 if(e.key==='-')engine?.zoom(1.28)
});
$('#renderView').onclick=()=>{
 const i=Math.max(gardenView-1,0);
 if(mode==='walk'){gallery.scrollTo(i,true);detail=false;story(false);leave();return}
 garden.close();stopHint();
 if(mode!=='walk'){gallery.scrollTo(i,true);loadPlace(i);paint(1.6);restoring=true;finish();restoring=false}
 gallery.scrollTo(i,true);detail=false;story(false);prior='park';
 try{history.replaceState({yu:'park',parent:'home'},'','#park')}catch{}
};
