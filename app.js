'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const media=(key,ext)=>'media/'+key+'.'+ext;
const places=[
 {file:'G01',time:'01',phase:'入口',title:'挑面门',copy:'站在柴王弄口，透过拱门，正好望见奥灶馆。',explain:'一双斜筷挑起一束木条。木条落到地面，沿街弯成了长椅。',x:.48,y:.46,lines:['穿过这道门，记得回一次头。','一碗面的工夫，坐熟一条巷。']},
 {file:'G02',time:'02',phase:'碗沿',title:'青花碗沿',copy:'大人坐在碗沿上，孩子沿着木坡爬上「鲫鱼背」。',explain:'面条盛进碗里，中间隆起。木条顺着这道弧线铺开，四周留出汤色的软地面。',x:.5,y:.54,lines:['她跑过的那圈，刚好是我的一碗面。','太阳晒过的木头，坐上去是暖的。']},
 {file:'G06',time:'03',phase:'长案',title:'日知长案',copy:'放学后，摊开一本作业，对面还有一个空位。',explain:'借来面馆拼桌的坐法。弧形长椅在这里加宽，靠近长案，给两边的人留出座位。',x:.48,y:.58,lines:['书签留在这一页，明天接着读。','如果你也读到这页，就替我折一只纸船。']},
 {file:'G05',time:'04',phase:'轻廊',title:'等汤轻廊',copy:'在面馆旁借一段屋檐，坐着等人，或翻两页书。',explain:'长椅沿着面馆伸到檐下。两张小桌和一格书匣，让路过的人也能坐一会儿。',x:.5,y:.5,lines:['雨停了也不急着走。','借了半边屋檐，听完了一场雨。']}
];
const intro=$('#intro'),walk=$('#walk'),field=$('#field'),track=$('#track'),pull=$('#pull'),editor=$('#editor');
let page=0,detail=false,viewer=null,toastId,mode='cover',drag=null,motion=0,lift=0;
const tell=text=>{clearTimeout(toastId);$('#status').textContent=text;toastId=setTimeout(()=>$('#status').textContent='',2600)};
track.innerHTML=places.map((p,i)=>'<figure><div class="plane"><img alt="'+p.title+'" data-key="'+p.file+'" draggable="false"><img class="model" alt="'+p.title+'" data-key="model'+i+'" draggable="false"></div></figure>').join('');
$('#marks').innerHTML=places.map(p=>'<button aria-label="'+p.time+' '+p.title+'">'+p.phase+'</button>').join('');
const marks=all('#marks button'),planes=all('.plane');
const gallery=EmblaCarousel(field,{container:track,watchSlides:false,loop:false,align:'start',duration:reduced.matches?0:24,watchDrag:(api,e)=>mode==='walk'&&!e.target.closest('button,header,input,#overlap')});
// Keep image URLs out of the hidden carousel until the visitor enters.
const sizes=window.yuFast?.sizes||{};
function previewURL(key){return sizes[key]?'small/'+key+'.webp':media(key,'webp')}
function showPhoto(img,key,priority='auto'){
 if(!img||img.dataset.loaded===key)return;
 img.dataset.loaded=key;img.dataset.key=key;img.fetchPriority=priority;
 img.onerror=()=>{
  if(img.getAttribute('src')!==media(key,'webp')){img.src=media(key,'webp');return}
  delete img.dataset.loaded;img.onerror=null
 };
 img.src=previewURL(key);
}
function loadPlace(i,model=false){
 const img=planes[i]?.children[+model];
 if(img)showPhoto(img,img.dataset.key,'high')
}
function position(){
 places.forEach((p,i)=>planes[i].firstChild.style.objectPosition=(p.x*100)+'% '+(p.y*100)+'%');
}
window.addEventListener('blur',()=>{if(drag)cancelLift()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&drag)cancelLift()});
function story(animated=true){
 if(mode==='walk')loadPlace(page,detail);
 const p=places[page];
 walk.classList.toggle('detail',detail);
 $('#time').textContent=p.time;$('#phase').textContent=L('园中四景','The park');$('#title').textContent=p.title;$('#copy').textContent=detail?p.explain:p.copy;
 $('#trace').innerHTML=icon('layers')+(detail?L('看场景','Scene'):L('看构件','Model'));
 $('#actions .city').innerHTML='<svg aria-hidden="true"><use href="#map"/></svg>'+L('玉山漫游','Old town');
 $('#trace').setAttribute('aria-expanded',String(detail));
 marks.forEach((b,i)=>b.setAttribute('aria-current',String(i===page)));
 
 position();
 if(animated&&!reduced.matches&&$('#story').animate){
  const e=$('#story');e.getAnimations().forEach(a=>a.cancel());e.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,easing:'ease-out'});
 }
}
function select(){
 page=gallery.selectedScrollSnap();detail=false;story();
 
}
gallery.on('select',select);
function jump(i){loadPlace(i);if(i!==page)gallery.scrollTo(i,reduced.matches)}
marks.forEach((b,i)=>b.onclick=()=>jump(i));
$('#trace').onclick=()=>{detail=!detail;story()};
function zoom(){
 enlarge(planes[page].children[detail?1:0])
}
function enlarge(pic,host=document.body){
 if(viewer||!pic.naturalWidth)return;
 const list=host===document.querySelector('#guide')?all('#photos img').filter(p=>p.naturalWidth||sizes[p.dataset.key]):[pic];
 const imageData=p=>{
  const key=p.dataset.key,dim=sizes[key];
  return {src:dim?media(key,'webp'):p.src,msrc:p.currentSrc||p.src,width:dim?.[0]||p.naturalWidth,height:dim?.[1]||p.naturalHeight,alt:p.alt}
 };
 viewer=new PhotoSwipe({appendToEl:host,index:list.indexOf(pic),dataSource:list.map(imageData),preload:[0,0],bgOpacity:.96,arrowPrev:true,arrowNext:true,showHideAnimationType:reduced.matches?'none':'fade',zoomTitle:L('缩放','Zoom'),closeTitle:L('关闭','Close'),maxZoomLevel:4,imageClickAction:'zoom',tapAction:'toggle-controls'});
 viewer.on('destroy',()=>viewer=null);viewer.init()
}
$('#zoom').onclick=zoom;track.addEventListener('click',e=>{if(!e.defaultPrevented&&mode==='walk')zoom()});
story(false);

// 筷尖上提，面尾始终藏在汤面下。开口的圆心取自入口照片的真实拱顶。
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
const sticks=$('#sticks'),nameBlock=$('#name'),invite=$('#invite'),pool=$('.drop');
function paint(t){
 lift=t;
 const opening=clamp((t-.54)/.46),p=places[0],c=Math.min(t,1);
 sticks.style.transform='translate3d('+(-1.2*Math.sin(c*3.14))+'%,'+(-c*18)+'%,0) rotate('+(-c*3.2)+'deg)';
 nameBlock.style.opacity=1-smooth(clamp(c*1.7));invite.style.opacity=1-smooth(clamp(c*4));
 pool.style.opacity=.8*Math.sin(c*Math.PI);pool.style.transform='scale('+(1+c*.8)+')';
 if(t<=.54){walk.classList.remove('show');return}
 const cx=field.clientWidth*.5,cy=field.clientHeight*.44;
 const r=opening*Math.min(field.clientWidth,field.clientHeight)*.34;
 const b=clamp((t-1)/.6);
 const rx=r+(innerWidth+innerHeight)*b,ry=r*.93+(innerWidth+innerHeight)*b;
 walk.classList.add('show');
 walk.style.clipPath='ellipse('+rx+'px '+ry+'px at '+cx+'px '+cy+'px)';
 walk.style.setProperty('--chrome',clamp(b*3));
}
function finish(){
 loadPlace(page);window.loadParkFonts?.();
 mode='walk';walk.style.clipPath='';walk.style.setProperty('--chrome',1);walk.classList.add('show');walk.inert=false;intro.inert=true;intro.hidden=true;syncNav();
 if(document.activeElement?.matches(':focus-visible'))$('#return').focus({preventScroll:true});
}
function tween(to,duration,end){
 cancelAnimationFrame(motion);
 const from=lift,start=performance.now();
 function frame(now){
  const x=clamp((now-start)/duration);
  const k=to===0?1-Math.pow(1-x,3):smooth(x);
  paint(from+(to-from)*k);
  if(x<1)motion=requestAnimationFrame(frame);else end()
 }
 if(reduced.matches){paint(to);end()}else motion=requestAnimationFrame(frame)
}
function enter(){
 stopHint();
 if(mode!=='cover')return;
 loadPlace(0);mode='entering';drag=null;
 tween(1.6,Math.round(815-405*lift),finish)
}
function cancelLift(){
 drag=null;
 if(mode==='cover')tween(0,320,hintLater);
}
function back(){
 cancelAnimationFrame(motion);drag=null;mode='cover';walk.inert=true;intro.hidden=false;intro.inert=false;gallery.scrollTo(0,true);detail=false;story(false);paint(0);hintLater();if(document.activeElement?.matches(':focus-visible'))$('#enter').focus({preventScroll:true})
}
let tap=false;function begin(e){tap=false;
 if(drag&&!e.isPrimary){cancelLift();return}
 if(mode!=='cover'||drag||!e.isPrimary||e.button!==0)return;
 stopHint();loadPlace(0);cancelAnimationFrame(motion);
 const distance=Math.max(95,Math.min(250,$('#dish').clientWidth*.435));
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:lift,distance,prev:e.clientY,last:e.timeStamp,speed:0};
 e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e){
 if(!drag||e.pointerId!==drag.id)return;
 const d=drag,dy=d.y-e.clientY;
 if(Math.abs(e.clientX-d.x)>Math.max(18,Math.abs(dy)*1.5)&&lift<.08){cancelLift();return}
 const delta=e.timeStamp-d.last;
 if(delta>4){d.speed=(d.prev-e.clientY)/delta;d.prev=e.clientY;d.last=e.timeStamp}
 paint(clamp(d.base+dy/d.distance))
}
function release(e){
 if(!drag||e.pointerId!==drag.id)return;
 tap=Math.hypot(e.clientY-drag.y,e.clientX-drag.x)<7;const speed=(e.timeStamp-drag.last<90)?drag.speed:0;
 drag=null;
 if(tap||(lift>=.68&&speed>-.38)||(lift>.35&&speed>.72))enter();else cancelLift()
}
for(const area of [pull]){
 area.onpointerdown=begin;area.onpointermove=move;area.onpointerup=release;
 area.onlostpointercapture=area.onpointercancel=e=>{if(drag?.id===e.pointerId)cancelLift()}
}
$('#enter').onclick=enter;pull.onclick=e=>{if(e.detail===0)enter()};

document.addEventListener('keydown',e=>{
 if(viewer||document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&mode!=='cover'){leave();return}
 if(mode==='cover'&&e.key==='ArrowUp'){e.preventDefault();enter()}
 if(mode==='walk'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();jump(Math.max(0,Math.min(places.length-1,page+(e.key==='ArrowRight'?1:-1))))}
});

// 接触筷子时直接接续当前上提幅度，离开或关闭页面时停用。
let hintTimer,hintFrame;
const glint=$('.glint');
function stopHint(){
 clearTimeout(hintTimer);cancelAnimationFrame(hintFrame);glint.style.opacity=0;
}
function hintLater(wait=3700){
 stopHint();if(mode!=='cover'||reduced.matches||document.hidden)return;
 hintTimer=setTimeout(()=>{
  if(drag||mode!=='cover'||document.querySelector('dialog[open]')||document.hidden)return;
  const start=performance.now();
  function hint(now){
   const q=Math.min(1,(now-start)/2200);
   const h=q<.39?smooth(q/.39):q<.52?1:1-smooth((q-.52)/.48);
   lift=.119*h;
   sticks.style.transform='translate3d('+(-.44*h)+'%,'+(-lift*18)+'%,0) rotate('+(-lift*3.2)+'deg)';
   glint.style.opacity=Math.sin(q*Math.PI)*.95;glint.style.transform='translateY('+(-.022*h*$("#dish").offsetWidth)+'px) scale('+(.56+q*.95)+')';
   pool.style.opacity=.65*Math.sin(q*Math.PI);pool.style.transform='scale('+(1+q)+')';
   if(q<1)hintFrame=requestAnimationFrame(hint);else hintLater(5100)
  }
  hintFrame=requestAnimationFrame(hint)
 },wait);
}
function resetHint(){
 stopHint();if(mode==='cover'&&!drag){cancelAnimationFrame(motion);paint(0);hintLater(1400)}
}
document.addEventListener('visibilitychange',resetHint);
reduced.addEventListener?.('change',resetHint);
hintLater(650);
