'use strict';
// WGS84 仅作选点索引。老街、馆舍与桥头放在所在街段，不代表入口坐标。
const routes=[
 ['寻味','ao chai bi fu xian yu','从奥灶馆出发，沿柴王弄向东，走到河边再沿县后街折回。玉山广场站可接地铁 11 号线。'],
 ['小园','fu qiao hong ji','富春苑与北侧桥头适合一起逛。红峰园在西、集美庭在东，可以另选一处顺路去坐坐。'],
 ['访古','ting yu hou zhong south','从亭林园向南看老城。琅环公园和侯北人美术馆可一并参观，经过老建筑时请把通道留给居民。'],
 ['听曲','stage west qiao theatre','从亭林园里的戏台到街口和河边，最后一站是片区以东的专业剧院。场次、入馆和票务请以场馆公告为准。']
];
const sites={
 ao:['奥灶馆','亭林路 · 柴王弄口',120.95144,31.38780,'ao','一碗奥灶面讲究趁热。先看面师傅把细面拢成的弧，再去看我们设计的木坡。','红汤爆鱼、白汤卤鸭，你认得哪一碗？','奥灶馆 亭林路','食','food',1],
 chai:['柴王弄','亭林路与北后街之间',120.95302,31.38761,'chai','老巷一头接亭林路，一头通北后街。走到墙上的长卷前，沿着画里的屋檐，找一找今天还看得见的轮廓。','停在墙边看一会儿，巷子中间留给来往的车。','柴王弄','巷','road',0],
 bi:['毕厅','柴王弄 22 号',120.95418,31.38776,'bi','在巷子里找一座旧宅。先看门墙的高低，再隔着巷子看整排屋脊，老房子的尺度就出来了。','外观寻访，进院前请确认开放情况。','柴王弄22号 毕厅','宅','bi',2],
 fu:['富春苑','昆小薇 · 北后街河畔',120.95562,31.38822,'fu','过了巷口，换到水边坐坐。小亭里正好背阴，隔着树影能看见岸边来往的人。','再往北找桥头，那里还有一处小游园。','富春苑 北后街','亭','river',1],
 qiao:['桥头小游园','昆小薇 · 富春苑北侧',120.95565,31.38891,'qiao','这块临水的闲地曾有一间废弃配电房。小园建好后，附近居民在凉亭下棋，也有人约上老友来唱昆曲。','从富春苑往北找桥头。图为后街河边环境，唱曲随兴，没有固定场次。','富春苑 北后街','曲','river',3],
 xian:['县后街','实验小学一带',120.95324,31.38678,'xian','放学时沿街走，听听店门口的人声和学校里的读书声。附近的聪明弄把数学公式写到了脚下。','绕开校门接送的人群，去巷口找一道算式。','县后街 昆山市实验小学','读','lane',2],
 yu:['玉山广场','轨道交通 11 号线',120.95265,31.38496,'yu','从地铁上来，先在廊下认认方向。北面是亭林路和奥灶馆，往南还能找到老城里的美术馆。','苏州公布的老城漫游线也从这里出发。','玉山广场地铁站','行','walk',0],
 hong:['红峰园','昆小薇 · 红峰新村南侧',120.9466,31.38495,'hong','从热闹的街面拐回住区，看看一条长凳怎样容下等人、歇脚、聊天三件事。','找一张既能看见孩子，又有树荫的座位。','红峰园 红峰新村','坐','park',2],
 ji:['集美庭','昆小薇 · 集街与樾阁南街',120.95862,31.38221,'ji','在集街北侧、樾阁南街东侧，街角给活动和停留各留了一块地方。走到廊下，听听场地里的声音有没有变。','从路口东北侧找入口，注意来车。','集街 樾阁南街 交叉口','聚','park',1],
 ting:['亭林园','玉峰山 · 亭林路北端',120.94921,31.39127,'pstone','为了纪念顾炎武，园子取了他的号「亭林」。这里有昆石、琼花和并蒂莲。我们的筷子底座借了昆石的形。','四月看琼花，夏天看莲。错过花期，移步昆石馆。','亭林园 东门','石','ting',0],
 hou:['侯北人美术馆','琅环公园 · 西街一带',120.9506,31.38282,'hou','美术馆从琅环公园里的老红楼扩建而来。进馆前，先隔着树看一眼红楼和新馆是怎么接在一起的。','馆休时可以先逛琅环公园，展讯以馆方为准。','侯北人美术馆','画','art',2],
 zhong:['中山纪念堂','南后街下塘 · 新阳街南门',120.95505,31.38173,'zhong','走到正门前，看看屋檐下中间的门和两边的小窗。再退到院边，把树影也收进画面。','若未开放，在公共区域看外观即可。','昆山 中山纪念堂 新阳街','堂','',2],
 south:['南后街','沿河街巷 · 上塘与下塘',120.9544,31.38393,'river','站在桥边看河两岸，水路把老屋的背面也变成了风景。找一家沿河的小店，坐到天色暗下来。','上塘、下塘分列河岸，过河请走开放的桥。','南后街上塘','水','',3],
 stage:['昆曲博物馆','亭林园内 · 近东门',120.94883,31.39109,'pgatehall','昆曲的水磨腔，在这里变成了水景。溪水绕过戏台，观演楼在对面。想象一下笛声要走多远才能到你耳边。','到园内按导览牌找馆，先核对开馆信息。','昆曲博物馆 亭林园','韵','ting',3],
 west:['大西门','特色街区 · 街头戏曲装置',120.9429,31.38819,'west','在街边找一段戏。扇子、水袖、人物的姿态，哪一样让你一眼认出戏台上的人？','街头装置可能更换，可顺路看一看留晖园一带。','大西门商业街 昆山','扇','',0],
 theatre:['昆山当代昆剧院','片区外延伸 · 梁辰鱼昆曲剧场',120.96663,31.38467,'kun','一折《游园》里，杜丽娘看见满园春色。先听笛子把旋律走一遍，再听演员怎样用一个字牵住一串音。','看戏前请确认当日剧目。','昆山当代昆剧院 梁辰鱼昆曲剧场','戏','house',3]
};
const guide=$('#guide'),opera=$('#opera'),journal=$('#journal'),chart=$('#chart'),points=$('#points'),pocket=$('#collected');
let route=0,site='ao',ids=[],seals=new Set(),savedLocally=true;
try{seals=new Set(JSON.parse(localStorage.getItem('yushan.seals.4')||'[]').filter(id=>Object.hasOwn(sites,id)))}catch{}
const amap=word=>'https://uri.amap.com/search?keyword='+encodeURIComponent('昆山市 '+word)+'&city='+encodeURIComponent('昆山')+'&view=map&src=yushanguide&callnative=0';
const link=(url,text)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+'</a>';
$('#area').src=media('area','webp');$('#drama').src=media('pacteurs','webp');
$('#routes').innerHTML=routes.map(r=>'<button>'+r[0]+'</button>').join('');
all('#routes button').forEach((b,i)=>b.onclick=()=>{if(route!==i)tour(i)});
const project=k=>[(sites[k][2]-120.936)*95000,(31.397-sites[k][3])*111100];
function layout(){
 const w=chart.clientWidth,h=chart.clientHeight;
 if(!guide.open||!w||!h||!ids.length)return;
 const coords=ids.map(project),x=coords.map(c=>c[0]),y=coords.map(c=>c[1]);
 const xmin=Math.min(...x),xmax=Math.max(...x),ymin=Math.min(...y),ymax=Math.max(...y);
 const s=Math.max(w/3230,h/2400,Math.min((w-85)/Math.max(300,xmax-xmin),(h-92)/Math.max(290,ymax-ymin)));
 const left=Math.min(0,Math.max(w-s*3230,w/2-s*(xmax+xmin)/2)),top=Math.min(0,Math.max(h-2400*s,(h-12)/2-s*(ymax+ymin)/2));
 Object.assign($('#terrain').style,{width:s*3230+'px',height:s*2400+'px',transform:'translate3d('+left+'px,'+top+'px,0)'});
 const used=[];
 all('#points button').forEach((b,i)=>{
  const x=coords[i][0]*s+left,y=coords[i][1]*s+top;
  let tx=x,ty=y;
  for(let j=0;j<15;j++){
   const obstacle=used.find(a=>Math.hypot(tx-a[0],ty-a[1])<43);
   if(!obstacle)break;
   const a=Math.atan2(ty-obstacle[1],tx-obstacle[0]);
   tx=Math.max(22,Math.min(w-22,obstacle[0]+45*Math.cos(a)));ty=Math.max(23,Math.min(h-33,obstacle[1]+45*Math.sin(a)));
   if(j>4)tx=Math.min(w-23,obstacle[0]+45)
  }
  used.push([tx,ty]);Object.assign(b.style,{left:tx+'px',top:ty+'px'});
  const wire=b.querySelector('i');wire.style.width=Math.hypot(tx-x,ty-y)+'px';wire.style.transform='rotate('+Math.atan2(y-ty,x-tx)+'rad)';
 });
 const taken=used.map(([x,y])=>[x-21,y-21,42,42]);
 taken.push([w-32,0,32,34],[w-157,h-20,157,20]);
 const clear=([x,y,a,b])=>x>2&&x+a<w-2&&y>2&&y+b<h-2&&!taken.some(([l,t,u,v])=>x<l+u&&y<t+v&&x+a>l&&y+b>t);
 const active=ids.indexOf(site),btn=points.children[active],label=btn.querySelector('strong'),[cx,cy]=used[active],lw=label.offsetWidth,lh=label.offsetHeight;
 const options=[[23,-lh/2],[-lw-23,-lh/2],[-lw/2,-lh-23],[-lw/2,23],[23,18],[-lw-23,18],[23,-lh-18],[-lw-23,-lh-18]];
 const preferred=options.map(([x,y])=>[Math.max(4,Math.min(w-lw-4,x+cx)),Math.max(4,Math.min(h-lh-4,y+cy)),lw,lh]).find(clear);
 label.style.visibility=preferred?'visible':'hidden';
 if(preferred){taken.push(preferred);label.style.left=preferred[0]-cx+22+'px';label.style.top=preferred[1]-cy+22+'px'}
 const roads=$('#roads');roads.replaceChildren();
 for(let [name,lon,lat,v] of [['亭林路',120.95178,31.38566,1],['中山路',120.946619,31.387237,1],['县后街',120.9531,31.38676],['集街',120.95558,31.38224],['樾阁北街',120.957735,31.386487,1],['马鞍山东路',120.946746,31.39067],['西街',120.950197,31.381838],['柴王弄',120.951844,31.387472],['玉峰山',120.94625,31.392]]){
  if(en)name=roadsEn[name];
  const x=left+(lon-120.936)*95000*s,y=top+(31.397-lat)*111100*s,len=name.length*(en?9:15)+7;
  const rw=v?18:len,rh=v?len:18,box=[x-rw/2,y-rh/2,rw,rh];
  if(!clear(box))continue;
  const span=document.createElement('span');span.textContent=name;
  Object.assign(span.style,{left:x+'px',top:y+'px',writingMode:v?'vertical-rl':'horizontal-tb'});
  roads.append(span);taken.push(box)
 }
}
new ResizeObserver(layout).observe(chart);
function tour(n,target){
 route=n;ids=routes[n][1].split(' ');site=ids.includes(target)?target:ids[0];
 all('#routes button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 points.innerHTML=ids.map((id,i)=>'<button aria-label="'+sites[id][0]+'"><i></i><strong>'+sites[id][0]+'</strong><b>'+(i+1)+'</b></button>').join('');
 $('#stops').innerHTML=ids.map((id,i)=>'<button><small>0'+(i+1)+'</small>'+sites[id][0]+'</button>').join('');
 for(const key of ['points','stops'])all('#'+key+' button').forEach((b,i)=>b.onclick=()=>pick(ids[i]));
 $('#road').open=false;pick(site)
}
function pick(id){
 if(!ids.includes(id))return;
 site=id;const [name,area,lon,lat,img,text,task,address,sign,source,scene]=sites[id];
 journal.scrollTop=0;$('#routePanel').scrollTop=0;$('#poi').textContent=name;$('#context').textContent=text;
 buildEntry(id);
 $('#listenHere').hidden=!(route===3||id==='qiao');
 for(const k of ['points','stops'])all('#'+k+' button').forEach((b,i)=>b.setAttribute('aria-current',String(ids[i]===id)));
 layout();
 updateStop(id);
 $('#utility').innerHTML=['地铁站','公共厕所','停车场','便利店'].map((k,i)=>link(amap(address+' '+k),L(k,['Metro','Restrooms','Parking','Shops'][i]))).join('');
 if(!reduced.matches)$('#facts').animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:250});
 setSeal();
}
function setSeal(){
 const had=seals.has(site);
 $('#seal').innerHTML=had?sites[site][8]:L('收印',icon('stamp'));$('#seal').setAttribute('aria-label',had?L('移除此印','Remove stamp'):L('收下游印','Collect stamp'));
 $('#seal').setAttribute('aria-pressed',String(had));$('#pocket span').textContent=L('游印','Stamps')
}
$('#seal').onclick=()=>{
 if(seals.has(site))seals.delete(site);else seals.add(site);
 try{localStorage.setItem('yushan.seals.4',JSON.stringify([...seals]))}catch{savedLocally=false}
 setSeal();if(!reduced.matches)$('#seal').animate([{transform:'rotate(-7deg) scale(1.4)'},{transform:'rotate(-7deg) scale(1)'}],{duration:230})
};
function catalog(on){
 pocket.hidden=!on;updateBack();$('#routePanel').hidden=on;$('#routes').hidden=on;
 if(!on){layout();return}
 $('#collected p').textContent=seals.size?L('已收 '+seals.size+' 枚',seals.size+' collected')+(savedLocally?'':L(' · 仅本次有效',' · This session only')):L('点景点照片上的「收印」，收藏第一枚游印。','Tap the stamp on a photo to collect it.');
 $('#collected div').innerHTML=Array.from(seals).map(id=>'<button data-site="'+id+'"><b>'+sites[id][8]+'</b>'+sites[id][0]+'</button>').join('');
 all('#collected div button').forEach(b=>b.onclick=()=>{const k=b.dataset.site;catalog(false);tour(routes.findIndex(r=>r[1].split(' ').includes(k)),k)})
}
$('#pocket').onclick=()=>catalog(pocket.hidden);$('#resume').onclick=()=>catalog(false);
function showGuide(n,id){
 if(drag)cancelLift();stopHint();
 if(!guide.open)guide.showModal();catalog(false);tour(n,id);syncNav();
}
all('.city').forEach(b=>b.onclick=()=>showGuide(route,site));
guide.onclose=resetHint;
$('#home').onclick=()=>pocket.hidden?leave():catalog(false);
const play=$('#play'),scrub=$('#scrub');
let trackK=null,wanted=false,isPlaying=false,playFrame=0;
function labels(){
 all('.audio').forEach(b=>{b.setAttribute('aria-pressed',String(isPlaying));b.querySelector('span').textContent=isPlaying?L('游园','Playing'):L('听昆曲','Kunqu');b.setAttribute('aria-label',isPlaying?L('昆曲播放中，打开曲页','Open player'):L('听昆曲','Listen to Kunqu'))});
 play.innerHTML=icon(isPlaying?'pause':'play');play.setAttribute('aria-label',isPlaying?L('暂停','Pause'):L('播放','Play'))
}
const stampTime=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function clock(t){
 scrub.value=t;scrub.style.setProperty('--played',100*t/scrub.max+'%');
 $('#clock span').textContent=stampTime(t);$('#clock span:last-child').textContent=stampTime(+scrub.max);
 $('#verse').classList.toggle('second',t>=15.5);
}
function tick(){
 cancelAnimationFrame(playFrame);if(!opera.open||!trackK)return;
 clock(Number(trackK.seek())||0);
 if(isPlaying)playFrame=requestAnimationFrame(tick)
}
function music(on){
 wanted=on;
 if(!trackK&&on){
  const fail=()=>{wanted=false;isPlaying=false;labels();play.innerHTML=icon('rotate-cw');play.setAttribute('aria-label',L('重试','Retry'));trackK?.unload();trackK=null};
  trackK=new Howl({src:[media('kun','mp3')],format:['mp3'],volume:.52,onplay(){if(!wanted||document.hidden){this.pause();return}isPlaying=true;labels();tick()},onload(){scrub.max=this.duration()},onpause(){isPlaying=false;labels()},onend(){if(!this.playing()){isPlaying=false;wanted=false;labels();cancelAnimationFrame(playFrame);clock(0)}},onplayerror:fail,onloaderror:fail})
 }
 if(!trackK)return;
 if(on){if(!trackK.playing())trackK.play()}else{trackK.pause();isPlaying=false;labels();cancelAnimationFrame(playFrame)}
}
function listen(){
 stopHint();if(!opera.open){opera.showModal();opera.scrollTop=0}if(!wanted)music(true);tick()
}
function seek(t){
 if(!trackK)return;
 const to=Math.max(0,Math.min(+scrub.max-.08,t));trackK.seek(to);clock(to);
 if(isPlaying)tick()
}
scrub.oninput=()=>seek(+scrub.value);
$('#rewind').onclick=()=>seek(+scrub.value-5);
$('#forward').onclick=()=>seek(+scrub.value+5);
all('#verse button').forEach((b,i)=>b.onclick=()=>{seek(i?15.5:0);if(!wanted)music(true)});

all('.audio').forEach(b=>b.onclick=listen);$('#listenHere').onclick=listen;
opera.onclose=()=>{music(false);cancelAnimationFrame(playFrame);if(!guide.open)resetHint()};
play.onclick=()=>music(!wanted);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&wanted)music(false)});
labels();
// 赛方照片局部中位数，圆心是采样框中心。色名为项目自拟。
const tints=[
 ['窗青','chai','#3A7E7E',497.5,77,'柴王弄长卷墙上方有一排青窗。封面沿用窗框的颜色，四周压暗一些，衬着碗沿的一圈白。'],
 ['水绿','fu','#B7D5B4',79,457,'从富春苑的小亭往左看，树下露出一线亮水。地图上的绿地和封面的细线就取自这里。'],
 ['匾红','ao','#884C47',328,129.5,'沿着奥灶馆的红灯笼往上看，二楼木匾的红更沉。收下游印时，纸上也落下这一抹红。'],
 ['河影','south','#394640',376,468.5,'河心映着天光，靠岸的一侧藏着树影。取水里暗下去的这一片绿，写地图边上的地名。'],
 ['檐墨','chai','#242B2B',527,124,'长卷墙上有一道窄檐，挡住阳光的地方，青色几乎变成墨色。内页的正文就用这个颜色。']
];
const paletteDialog=$('#colors'),sourcePhoto=$('#sourcePhoto');
$('#chips').innerHTML=tints.map(([n,k,c])=>'<button style="--tint:'+c+'" aria-label="'+n+'"></button>').join('');
function swatch(i){
 const [name,key,hex,x,y,story]=tints[i],place=sites[key];
 const photo=media(place[4],'webp'),figure=$('#sample');
 sourcePhoto.alt=place[0]+L('取色实景',' colour sample');
 sourcePhoto.onload=()=>{
  figure.style.setProperty('--x',x/sourcePhoto.naturalWidth*100+'%');figure.style.setProperty('--y',y/sourcePhoto.naturalHeight*100+'%');
  if(!reduced.matches)figure.animate([{opacity:.4},{opacity:1}],{duration:260});
 };
 sourcePhoto.src=photo;$('#tone').style.background=hex;$('#hex').textContent=hex;$('#hue').textContent=name;$('#colorStory').textContent=story.split(en?'.':'。')[0]+(en?'.':'。');
 $('#origin').textContent=L('地图 · ','Map · ')+place[0];$('#origin').onclick=()=>{paletteDialog.close();showGuide(key==='south'?2:0,key)};
 all('#chips button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
}
all('#chips button').forEach((b,i)=>b.onclick=()=>swatch(i));
$('#palette').onclick=()=>{stopHint();paletteDialog.showModal();swatch(0)};
paletteDialog.onclose=()=>{if(!guide.open)resetHint()};
document.fonts.ready.then(layout);
