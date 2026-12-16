'use strict';
const message=$('#message'),proof=$('#postcard'),memo={},card=document.createElement('canvas'),ink=card.getContext('2d');
card.width=1080;card.height=1536;
let suggestion=0,timer,saved=true,originalPic;
const storageKey=()=>L('yushan.card.3.','yushan.card.en.')+places[page].file;
function render(){
 clearTimeout(timer);
 const p=places[page],pic=originalPic?.naturalWidth?originalPic:planes[page].querySelector('img');
 if(!pic.naturalWidth){$('#tip').textContent=L('图片还在加载','Image loading…');return}
 const ctx=ink;
 ctx.fillStyle='#eff5f3';ctx.fillRect(0,0,1080,1536);
 const w=976,h=858,k=Math.max(w/pic.naturalWidth,h/pic.naturalHeight),bw=w/k,bh=h/k;
 const sy=Math.min(pic.naturalHeight-bh,Math.max(0,p.y*pic.naturalHeight-.46*bh));
 ctx.drawImage(pic,(pic.naturalWidth-bw)*.5,sy,bw,bh,52,52,w,h);
 ctx.fillStyle='#305c5c';ctx.font=L('84px brush,kai','64px kai,sans-serif');ctx.fillText(p.title,62,1043,775);
 ctx.textAlign='right';ctx.font='49px kai,sans-serif';ctx.fillText(p.time,1016,1038);ctx.textAlign='left';
 ctx.fillRect(66,1090,948,2);
 const text=message.value.trim()||p.lines[suggestion%p.lines.length];ctx.font=L('43px kai,sans-serif','38px kai,sans-serif');
 let row='',rows=[];
 for(const ch of Array.from(text.replace(/\s+/g,' '))){
  if(ctx.measureText(row+ch).width>937){rows.push(row);row=''}
  row+=ch;
 }
 rows.push(row);rows.forEach((line,i)=>ctx.fillText(line,68,1186+i*76,942));
 ctx.fillStyle='#884c47';ctx.fillRect(65,1400,76,76);ctx.fillStyle='#f8faf6';ctx.font='32px brush,kai';ctx.fillText('玉山',71,1449);
 ctx.fillStyle='#305c5c';ctx.font='40px brush,kai';ctx.fillText(L('一面之缘','A Bowl in Yushan'),167,1452);
 ctx.textAlign='right';ctx.font='27px kai,sans-serif';ctx.fillText(L('昆山 · 柴王弄     /     公园设计效果','Kunshan   /   Park concept'),1014,1454);ctx.textAlign='left';
 try{proof.src=card.toDataURL('image/jpeg',.94);$('#save').disabled=false}
 catch{$('#tip').textContent=L('浏览器限制本地图片导出，请改用独立版。','Try exporting from the standalone edition.');$('#save').disabled=true}
}
function remember(){
 const key=storageKey();memo[key]=message.value;
 try{localStorage.setItem(key,message.value);saved=true}catch{saved=false}
 $('#tip').textContent=saved?L('草稿只留在本机，手机可长按图片保存。','Drafts stay on this device. Hold the image to save.'):L('草稿仅本次有效，请及时保存图片。','Save the image before closing this page.');
}
function draft(){
 $('#count').textContent=message.value.length+'/'+message.maxLength;
 clearTimeout(timer);timer=setTimeout(render,110)
}
$('#write').onclick=()=>{
 const key=storageKey();suggestion=0;
 proof.removeAttribute('src');$('#save').disabled=true;originalPic=new Image();
 originalPic.onload=()=>{if(editor.open)render()};
 originalPic.src=media(places[page].file,'webp');
 planes[page].firstChild.addEventListener('load',()=>{if(editor.open)render()},{once:true});
 let value=memo[key];
 if(value===undefined)try{value=localStorage.getItem(key)}catch{}
 message.value=value??places[page].lines[0];
 $('#tip').textContent=L('草稿只留在本机，手机可长按图片保存。','Drafts stay on this device. Hold the image to save.');
 draft();render();editor.showModal();editor.scrollTop=0;
 document.fonts.ready.then(()=>{if(editor.open)render()});
};
message.oninput=()=>{remember();draft()};
$('#stamp').onclick=()=>{
 const samples=places[page].lines;
 if(message.value.trim()&&!samples.includes(message.value)){
  const key=storageKey();memo[key+'.keep']=message.value
 }
 const options=[...samples];if(memo[storageKey()+'.keep'])options.push(memo[storageKey()+'.keep']);
 suggestion=(options.indexOf(message.value)+1)%options.length;
 message.value=options[suggestion];remember();draft();render()
};
$('#save').onclick=async()=>{
 render();if(!proof.src||$('#save').disabled)return;
 const filename=L('一面之缘_','Yushan_')+places[page].title+'.jpg';
 const raw=atob(proof.src.split(',')[1]);
 const file=new File([Uint8Array.from(raw,s=>s.charCodeAt(0))],filename,{type:'image/jpeg'});
 const link=document.createElement('a'),url=URL.createObjectURL(file);
 link.download=filename;link.href=url;document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
 $('#tip').textContent=L('如未自动下载，可长按上方图片保存。','If needed, press and hold the image to save.')
};
editor.addEventListener('click',e=>{if(e.target===editor){const r=editor.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)editor.close()}});

