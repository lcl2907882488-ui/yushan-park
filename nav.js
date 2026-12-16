'use strict';
const recordings=[
 ['牡丹亭 · 游园','魏春荣','A Walk in the Garden','Wei Chunrong','2023/04/27/VIDEz2Fe02nUoPPKXZUcov7g230427'],
 ['牡丹亭 · 惊梦','张尧、张娜','The Dream','Zhang Yao, Zhang Na','2024/07/23/VIDEQxapCQKZyk7WpINNQkdi240723'],
 ['玉簪记 · 琴挑','何赛飞','The Jade Hairpin','He Saifei','2022/07/03/VIDEomGrluPeRc30E1GpQgU1220703'],
 ['长生殿','罗晨雪、倪徐浩','Palace of Eternal Life','Luo Chenxue, Ni Xuhao','2024/02/04/VIDEEQnYY1teVx86PtlL3k3R240204'],
 ['桃花扇','单雯、张争耀','The Peach Blossom Fan','Shan Wen, Zhang Zhengyao','2026/05/28/VIDEEKtj5v3KPH2COfBh8fv2260528'],
 ['西厢记','吴心怡、王恒涛','The Western Chamber','Wu Xinyi, Wang Hengtao','2026/02/21/VIDEerFkT3WOHshWDnooLaIq260221']
];
function refreshSongs(){
 $('#performances').innerHTML='<h4>'+L('央视演唱选段','CCTV performances')+'</h4>'+recordings.map(([z,p,e,a,u])=>link('https://tv.cctv.com/'+u+'.shtml','<span>'+L(z,e)+'</span><small>'+L(p,a)+'</small> ↗')).join('');
 $('#performances').onclick=()=>music(false);
 $('#tip').textContent=L('长按图片也可保存。','Press and hold to save.');
}
function updateStop(id){
 const i=ids.indexOf(id);
 $('#stopMenu').replaceChildren(...ids.map((k,j)=>new Option((j+1)+' / '+ids.length+'　'+sites[k][0],k,false,k===id)));
 $('#earlier').disabled=i===0;$('#later').disabled=i===ids.length-1;
 $('#road').open=false;
}
$('#earlier').onclick=()=>pick(ids[ids.indexOf(site)-1]);
$('#later').onclick=()=>pick(ids[ids.indexOf(site)+1]);
$('#stopMenu').onchange=e=>pick(e.target.value);
function updateBack(){
 $('#home').textContent='‹ '+(!pocket.hidden?L('地图','Map'):mode==='walk'?L('四景','Park'):L('首页','Home'));
 $('.guidehead h2').textContent=pocket.hidden?L('玉山漫游','Old town'):L('我的游印','My stamps');
 $('#pocket').hidden=!pocket.hidden;
}
const mobile=$('#mobile');
$('#phone').onclick=()=>{
 stopHint(); const box=$('#qr');box.replaceChildren();
 const address=new URL(location.href);address.hash='';address.search='';
 const local=/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(address.hostname)||!/^https?:$/.test(address.protocol);
 if(!local){
  const qr=new QR(-1,0);qr.addData(address.href);qr.make();
  const n=qr.getModuleCount(),size=(n+8)*6,canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,size,size);ctx.fillStyle='#112823';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*6,(y+4)*6,6,6);
  box.append(canvas);
 }
 $('#mobile p').textContent=local?L('手机和 Mac 连同一个 Wi-Fi。在 H5 文件夹双击「手机扫码_v7.command」，用手机相机扫弹出的二维码。','Join the same Wi-Fi. On the Mac, run 手机扫码_v7.command in H5 and scan the code.'):address.protocol==='https:'?L('用手机相机扫码打开。','Scan with your phone camera.'):L('手机和电脑连同一个 Wi-Fi，用相机扫码。','On the same Wi-Fi, scan with your camera.');
 preview.textContent=L('在电脑上预览手机版','Preview mobile layout');mobile.showModal();
};
const preview=document.createElement('button');
preview.id='previewPhone';mobile.append(preview);
preview.onclick=()=>{
 mobile.classList.add('preview');
 const frame=document.createElement('iframe');const previewURL=new URL(location.href);previewURL.searchParams.set('preview','phone');frame.src=previewURL.href;frame.title=L('手机预览','Mobile preview');mobile.append(frame);
};
mobile.onclose=()=>{mobile.querySelector('iframe')?.remove();mobile.classList.remove('preview');resetHint()};

let prior='',restoring=false;
function current(){return garden.open?'3d':guide.open?'map':mode==='walk'?'park':'home'}
function syncNav(){
 const key=current();if(prior===key||restoring)return;
 try{history.pushState({yu:key,parent:prior},'', '#'+key)}catch{}
 prior=key;
}
function leave(){
 if(history.state?.parent&&history.state.yu===current()){history.back();return}
 if(garden.open)garden.close();else if(guide.open)guide.close();else back();prior=current();
}
$('#return').onclick=leave;
guide.addEventListener('cancel',e=>{if(e.defaultPrevented)return;e.preventDefault();if(!pocket.hidden)catalog(false);else leave()});
window.addEventListener('popstate',e=>{
 restoring=true;viewer?.close();
 for(const dlg of all('dialog[open]'))if(dlg!==guide)dlg.close();
 const key=e.state?.yu||'home';
 if(key!=='map'&&guide.open)guide.close();
 if(key==='home')back();
 if(key==='park'&&mode!=='walk'){stopHint();paint(1.6);finish()}
 if(key==='map')showGuide(route,site);
 if(key==='3d')openGarden(e.state.view||0);
 prior=key;restoring=false
});
const direct3D=location.hash==='#3d';
prior='home';
try{history.replaceState({yu:'home'},'',location.href.split('#')[0])}catch{}
localise();
if(direct3D)openGarden(0);
