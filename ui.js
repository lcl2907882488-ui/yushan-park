'use strict';
const roadsEn={'亭林路':'Tinglin Rd','中山路':'Zhongshan Rd','县后街':'Xianhou St','集街':'Ji St','樾阁北街':'N Yuege St','马鞍山东路':'E Ma’anshan Rd','西街':'West St','柴王弄':'Chaiwang Ln','玉峰山':'Yufeng Hill'};
const captions={
 p21:['改造前 · 南广场','South Plaza before redesign'],p26:['毕厅周边','Bi residence and surroundings'],p32:['树下的座位','Seats under the trees'],p41:['广场廊下','Square canopy'],p47:['入夜以后','After dark'],p72:['琅环公园红楼','The red house'],part7:['馆内展览','Inside the gallery'],p11:['街区夜景','After dark'],pstone:['昆石馆','Kun Stone Museum'],plotus:['园中夏荷','Summer lotus'],pting2:['亭林园一带','Tinglin Park area'],pgatehall:['昆曲博物馆','Kunqu Museum'],phallstage:['临水戏台','The waterside stage'],pacteurs:['园中戏曲演出','Opera in the park'],pgarden:['戏曲选景','On stage'],p140:['后街河岸','Houjie riverbank'],p133:['沿河绿地','Riverside greenery'],qiao:['后街河畔','On the riverbank'],priver2:['河边小园','Riverside garden'],ppark13:['同片区另看 · 魔方花园','Also in Hongfeng · Cube Garden'],ppark18:['集美庭夜色','Jimei after dark'],ppark26:['集美庭活动场','Jimei play court'],priver5:['集美庭街角','Jimei street corner'],kun:['剧院与演出','Theatre and performance'],phouse2:['昆山当代昆剧院','Kunshan Kunqu Theatre']
};
const eta=k=>walks[k][0]+L(' 分钟',' min');
const metres=k=>walks[k][1]+L(' 米',' m');
const near=k=>walks[k][4].endsWith('*');
function buildEntry(id){
 const [m,d,x,y,point,zh,eng,files]=walks[id],info=reads[id],target=point.replace('*','');
 $('#start').textContent=L('从奥灶馆南广场出发','From Aozhao South Plaza');
 $('#distance').textContent=metres(id)+L(' · 约 ',' · ~')+eta(id);
 $('#amap').href='https://uri.amap.com/navigation?from=120.955655,31.385371,'+encodeURIComponent('奥灶馆南广场')+'&to='+x+','+y+','+encodeURIComponent(target)+'&mode=walk&src=yushanguide&callnative=0';
 $('#amap').setAttribute('aria-label',L('从南广场步行至'+target,'Walk from South Plaza to '+sites[id][0]+' in Amap'));
 $('#history').open=false;$('#history summary').textContent=L('景点介绍','About this stop');$('#extra').textContent=info[en?7:1];
 $('#routeNote').textContent=near(id)?L('步行至','To ')+L(target.endsWith('附近')?target:target+'附近',eng+' area'):'';
 const rail=$('#photos'),items=files.split(' ');
 rail.innerHTML=items.map(k=>'<button><img draggable="false" data-key="'+k+'" alt="'+(captions[k]?L(...captions[k]):sites[id][0])+'"></button>').join('');
 rail.scrollLeft=0;
 const update=()=>{
  const i=Math.min(items.length-1,Math.max(0,Math.round(rail.scrollLeft/(rail.firstElementChild.offsetWidth+6)))),item=rail.children[i];
  showPhoto(item.firstChild,items[i],'high');
  $('#prevPic').disabled=i===0;$('#nextPic').disabled=i===items.length-1;$('#counter').innerHTML=icon('images')+'<span>'+item.firstChild.alt+'</span><b>'+(i+1)+'　/　'+items.length+'</b>';
 };
 rail.onscroll=update;update();
 Array.from(rail.children).forEach(b=>b.onclick=()=>enlarge(b.firstChild,guide));
 function photoStep(n){
  const next=Math.round(rail.scrollLeft/(rail.firstElementChild.offsetWidth+6))+n;
  if(items[next])showPhoto(rail.children[next].firstChild,items[next],'high');
  rail.scrollBy({left:n*(rail.firstElementChild.offsetWidth+6),behavior:reduced.matches?'instant':'smooth'})}
 $('#prevPic').onclick=()=>photoStep(-1);$('#nextPic').onclick=()=>photoStep(1);

}
$('#duration').insertAdjacentHTML('afterend','<div id="routeNote"></div>');
const zooms=[
 ['rock','筷脚与昆石','斜筷从低矮的仿昆石间伸出。','The base','The chopsticks rise from a cluster of low, porous stones.'],
 ['slats','鲫鱼背','一根根木条排在一起，弯出鱼背的弧度。','A carp’s back','Curved timber slats trace the ridge.'],
 ['desk','放学以后','同一张长案，两边都能坐。','After school','One table, seats on both sides.'],
 ['night','雨夜轻廊','长椅到了檐下，成了一处等人的地方。','Evening shelter','The bench continues under the canopy.']
];
const lens=$('#lens');
$('#closeup').onclick=()=>{
 const a=zooms[page];$('#lens h3').textContent=a[en?3:1];$('#lens p').textContent=a[en?4:2];
 const pic=$('#macro img');showPhoto(pic,a[0],'high');pic.alt=$('#lens h3').textContent;
 lens.dataset.scene=String(page);lens.showModal();lens.scrollTop=0
};
$('#macro').onclick=()=>enlarge($('#macro img'),lens);
for(const el of [guide,lens])el.addEventListener('cancel',e=>{if(viewer){e.preventDefault();viewer.close()}});
const phrases={
 '一面之缘 · 玉山漫游 v6':'Yushan · v6','手机访问':'On phone','首页':'Home','选择景点':'Select stop','上一站':'Previous stop','下一站':'Next stop','上一张':'Previous photo','下一张':'Next photo','附近设施':'Nearby services','选择园景':'Choose a scene','牡丹亭 · 笛声拟奏':'Peony Pavilion · Flute','玉山取色':'Local hues','昆山玉山老城 · 柴王弄':'A Bowl in Yushan · Kunshan','园中四景':'The park','玉山漫游':'Old town','明信片':'Postcard','近看':'Details','高德步行':'Amap',
 '我的玉山游印':'My Yushan stamps','继续逛':'Keep exploring','昆曲　·　牡丹亭':'The Peony Pavilion','皂罗袍':'Zao Luo Pao','《游园》选句 · 笛声拟奏':'A Walk in the Garden · Digital flute','原来姹紫嫣红开遍，':'What a riot of crimson and purple,','似这般都付与断井颓垣。':'left to a broken well and crumbling walls.','杜丽娘初次进园，才发现自家的花园早已开满了花。听到「断井颓垣」，眼前的春色忽然有了几分惋惜。':'On her first visit to the garden, Du Liniang discovers spring in full bloom. A broken well and crumbling walls turn her delight to regret.','魏春荣演唱':'Wei Chunrong','亭林园戏台':'Visit the stage','公园设计效果图':'Park concept visualisation','给后来的人':'A postcard','换一句':'New line','保存图片':'Save image','北':'N','听昆曲':'Kunqu','挑面进园':'Enter the park','挑起面条进入口袋公园':'Lift the noodles to enter','园中一日':'A day in the park','放大查看':'Enlarge image','按时间游园':'Time of day','回到原页':'Back','游览主题':'Themes','玉山老城道路与水系底图':'Yushan streets and canals','昆曲小听':'Kunqu player','昆曲舞台':'Kunqu stage','收起曲页':'Close player','乐曲进度':'Track position','后退五秒':'Back five seconds','前进五秒':'Forward five seconds','关闭':'Close','可长按保存的明信片':'Press and hold to save','明信片留言':'Your message','写下此刻想留的一句话':'A line to remember this place by','合上色页':'Close palette','实景取色':'Colours from street photos','左右拖动对照青花碗与庭院':'Slide to compare bowl and courtyard'
};
const bindings=[];
function bind(node,key){const raw=node[key],zh=raw.trim();if(phrases[zh])bindings.push(()=>node[key]=en?raw.replace(zh,phrases[zh]):raw)}
const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
while(walker.nextNode())if(!walker.currentNode.parentElement.closest('script,style,#icons,#track,#marks,#routes,.audio'))bind(walker.currentNode,'nodeValue');
all('[aria-label],[alt],[placeholder]').forEach(el=>{for(const a of el.attributes)if(['aria-label','alt','placeholder'].includes(a.name))bind(a,'value')});
const english=[
 ['Gate','Noodle Gate','','From Chaiwang Lane the arch frames Aozhao Restaurant.','Two chopsticks lift timber strands from a continuous bench.',['Through the arch, a glimpse of home.','A bowl in Yushan.']],
 ['Rim','Porcelain Rim','','Watch children climb the wooden ridge from the rim of the bowl.','The mound of noodles becomes a play slope on a broth-coloured surface.',['A circle to run around.','Warm wood in the sun.']],
 ['Table','Reading Table','','After school, there is room for another reader across the table.','The shared table borrows the seating of a noodle shop.',['One more page.','A note for another reader.']],
 ['Eaves','Soup Shelter','','A place to wait for a friend or read a little.','The long bench meets small tables and a bookshelf under the canopy.',['Stay a while.','We shared the shelter.']]
];
const routeTexts=[['Taste','Walk east from Aozhao along Chaiwang Lane. Return via Xianhou Street for Line 11 at Yushan Square.'],['Gardens','Pair Fuchun with the bridge garden. For another walk, try Hongfeng to the west or Jimei to the east.'],['History','Head south from Tinglin Park to the galleries in Langhuan Park. Keep residential entrances clear.'],['Kunqu','From Tinglin Park to a riverside gathering and the theatre in the east. Check admission and performances before visiting.']];
const hues=[['Window teal','The teal windows above the mural on Chaiwang Lane gave the opening screen its colour. Darker edges bring out the white rim of the bowl.'],['River green','A sliver of water beneath the trees beside Fuchun Garden inspired the map greens and fine lines on the cover.'],['Sign red','Look above the lanterns at Aozhao. The deep red of the wooden sign reappears in the stamps.'],['Reflections','Trees darken the edge of the canal. That shaded green is the colour of place names on the map.'],['Eaves','In the shade below the eaves on Chaiwang Lane the teal is almost black. We use it for the text.']];
const original=JSON.parse(JSON.stringify({places,sites,routes,tints}));
function localise(){
 document.documentElement.lang=L('zh-CN','en');bindings.forEach(f=>f());
 $('h1').setAttribute('aria-label',L('一面之缘','A Bowl in Yushan'));
 all('.lang').forEach(b=>{b.innerHTML=icon('globe')+L('EN','中文');b.setAttribute('aria-label',L('English','中文'));b.onclick=()=>{en=!en;try{localStorage.setItem('yushan.lang',L('zh','en'))}catch{}localise()}});
 message.maxLength=en?68:42;
 places.forEach((p,i)=>{
  const [phase,title,tag,copy,explain,lines]=english[i];
  Object.assign(p,en?{phase,title,tag,copy,explain,lines}:original.places[i]);
  marks[i].textContent=p.phase;marks[i].setAttribute('aria-label',p.time+' '+p.title);
  planes[i].firstChild.alt=p.title+L('设计效果图',' concept');planes[i].lastChild.alt=p.title+L('构件图',' model')
 });
 Object.entries(sites).forEach(([k,p])=>{
  const a=reads[k],z=original.sites[k];
  p[0]=L(z[0],a[2]);p[1]=L(z[1],a[3]);p[5]=L(z[5],a[4]);p[6]=L(z[6],a[5]);
  p[2]=walks[k][2]-.00424;p[3]=walks[k][3]+.00209;
 });
 routes.forEach((r,i)=>{r[0]=L(original.routes[i][0],routeTexts[i][0]);r[2]=L(original.routes[i][2],routeTexts[i][1]);all('#routes button')[i].textContent=r[0]});
 tints.forEach((h,i)=>{h[0]=L(original.tints[i][0],hues[i][0]);h[5]=L(original.tints[i][5],hues[i][1]);all('#chips button')[i].setAttribute('aria-label',h[0])});
 labels();story(false);refreshSongs();gardenLabels();
 if(guide.open){
  const collected=!pocket.hidden,road=$('#road').open,history=$('#history').open,scroll=journal.scrollTop,panelTop=$('#routePanel').scrollTop,left=$('#photos').scrollLeft;
  tour(route,site);catalog(collected);$('#road').open=road;$('#history').open=history;$('#photos').scrollLeft=left;journal.scrollTop=scroll;$('#routePanel').scrollTop=panelTop;
 }
}
