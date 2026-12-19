'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), main=$('#main'), panel=$('#panel'), viewer=$('#viewer'), player=$('#player');
const shapes={
key:'<circle cx="7" cy="7" r="5.2"/><circle cx="7" cy="7" r="1.5"/><path d="m11 11 10 10m-6-6 3-3m0 6 3-3"/>',
moon:'<path d="M21 14A9.2 9.2 0 0 1 10 3 9.3 9.3 0 1 0 21 14Z"/><path d="M17 3v6m-3-3h6"/>',
motion:'<path d="M2 12Q5 2 9 12T16 12T22 12M2 18Q5 8 9 18T16 18T22 18" transform="translate(0 -2)"/>',
book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v15"/>',
heart:'<path d="M12 21S2 14 2 8a5.35 5.35 0 0 1 10-2.5A5.35 5.35 0 0 1 22 8c0 6-10 13-10 13Z"/>',
photo:'<rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="8.5" cy="9" r="2"/><path d="m3 19 5-5 3 3 6-6 5 5"/>',
film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M6 3v18M18 3v18M2 8h4M2 16h4m12 0h4m-4-8h4M2 12h20"/>',
flower:'<path d="M12 21V11m0 10q0-6 7-7-2 7-7 7ZM12 19q-1-6-8-7 1 6 8 7ZM6 3q4 1 6 4 3-4 6-4 1 9-6 9T6 3ZM9 4l3-3 3 3"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
close:'<path d="M5 5l14 14M5 19 19 5"/>',play:'<path d="M5 3v18l15-9Z" fill="currentColor"/>',pause:'<path d="M8 4v16M16 4v16" stroke-width="4"/>',
rotate:'<path d="M3 11a9 9 0 1 1 3 8M3 3v8h8"/>', jewel:'<path d="M2 9 7 3h10l5 6-10 12Zm0 0h20M9 3 7 9l5 12 5-12-2-6"/>',
spark:'<path d="M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2ZM20 1v5m-2.5-2.5h5"/>',
grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>'
};
function icon(name,size=20){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.55" aria-hidden="true">'+shapes[name]+'</svg>'}
const routeList=[
 ['home','Entrance','key',entrance],['story','Our story','book',story],['flowers','The flower room','flower',flowers],['booth','The photobooth','film',booth],['muse','Through my eyes','spark',muse],['album','Our gallery','photo',album],['pocket','Things I carry','jewel',pocket],['near','Across the distance','heart',near],['letter','A letter for you','mail',letter]];
let room='home',moving=true,emcee,chapter=0,scene=0,filter='all',mediaKind='all',viewerItems=[],shown=0,angle=0;
const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('ny-'+key))??def}catch{return def}}, save=(key,val)=>{try{localStorage.setItem('ny-'+key,JSON.stringify(val))}catch{}};
const hearts=new Set(read('hearts',[]));
let countTimer, musicWanted=true, waitingForTap=true;
const musicButton=$('#music');
player.volume=.45;

function musicUI(){
 const on=!player.paused&&!player.ended;
 const label=(on?'Pause':'Play')+' Udaarian';
 musicButton.setAttribute('aria-label',label);
 musicButton.title=label;
 musicButton.classList.toggle('playing',on);
 musicButton.querySelector('.tuneIcon').innerHTML=icon(on?'pause':'play',15);
}
function clipHasSound(){
 const clip=$('#viewer video');
 return clip&&!clip.paused&&!clip.ended&&!clip.muted;
}
function syncMusic(){
 if(!musicWanted||clipHasSound()){
  player.pause();
  musicUI();
  return;
 }
 if(!player.paused)return;
 // The initial request can be declined until a visitor interacts with the page.
 const request=player.play();
 if(request)request.catch(musicUI);
}
function startAfterGesture(e){
 if(!waitingForTap||!musicWanted||musicButton.contains(e.target)||clipHasSound())return;
 if(e.type==='keydown'&&(e.repeat||e.altKey||e.ctrlKey||e.metaKey||!['Enter',' '].includes(e.key)))return;
 syncMusic();
}
function finishFirstPlay(){
 waitingForTap=false;
 document.removeEventListener('click',startAfterGesture,true);
 document.removeEventListener('keydown',startAfterGesture,true);
}
player.addEventListener('playing',()=>{
 if(!musicWanted||clipHasSound()){player.pause();return}
 finishFirstPlay();
 musicUI();
});
for(const e of ['play','pause','error','ended'])player.addEventListener(e,musicUI);
musicButton.addEventListener('click',()=>{
 musicWanted=player.paused;
 player.autoplay=false;
 if(!musicWanted)finishFirstPlay();
 syncMusic();
});
document.addEventListener('click',startAfterGesture,true);
document.addEventListener('keydown',startAfterGesture,true);
musicUI();
if(!player.paused)finishFirstPlay();
syncMusic();
function stopPreview(){clearTimeout(emcee);$$('main video').forEach(v=>v.pause())}
function playPreview(){let v=$('#sceneVideo');if(v&&moving&&!document.hidden&&!viewer.open&&!panel.open)v.play().catch(()=>{})}
function modal(title,html){
 stopPreview();panel.innerHTML='<div class="dHead"><h2 id="paneltitle">'+title+'</h2><button class="icon" data-act="close" aria-label="Close">'+icon('close')+'</button></div>'+html;
 panel.showModal();panel.scrollTop=0
}
panel.onclose=playPreview;
const shortcuts=[['home','Home','moon'],['story','Story','book'],['album','Gallery','photo'],['near','Hugs','heart'],['letter','Letter','mail']];
function renderNav(){
 $('#quick').innerHTML=shortcuts.map(([id,n,g])=>'<a href="#'+id+'" '+(room===id?'aria-current="page"':'')+'>'+icon(g,19)+'<span>'+n+'</span></a>').join('');
}
const hints=['Back to the entrance','All '+chapters.length+' memories, in order','Bouquets and their stories','Hugs, kisses and both films','Five little notes for you','All our photos and videos','The ring, hair tie and more','Hugs and kisses from afar','Open your envelope'];
$('#rooms').onclick=()=>modal('All rooms',routeList.map(([id,name,s],i)=>'<a class="roomLink" href="#'+id+'" '+(room===id?'aria-current="page"':'')+'>'+icon(s,21)+'<span>'+name+'<small>'+hints[i]+'</small></span>'+(room===id?'<em>Here</em>':'')+'</a>').join(''));
function updateMotion(){
 document.body.classList.toggle('still',!moving);
 $('#motion').innerHTML=icon(moving?'motion':'pause',21)+'<span>Motion '+(moving?'on':'off')+'</span>';
 $('#motion').setAttribute('aria-label','Motion '+(moving?'on':'off'));
 $('#motion').setAttribute('aria-pressed',moving);
 if(moving)playPreview();else stopPreview();
 if(room==='near')setBearMotion(moving)
}
$('#motion').onclick=()=>{moving=!moving;updateMotion()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview();else playPreview()});
function entrance(){
 return '<section class="hero"><picture class="backdrop"><source media="(max-aspect-ratio: 4/5)" srcset="art/atrium.png"><img src="art/hall.png" fetchpriority="high" alt=""></picture><div class="greeting"><div class="celestial"><img src="art/moon.svg" alt=""></div><h1>The Museum <i>of Us</i></h1><p>For my moon, Yusra</p><a class="gold ticket" href="#story">'+icon('key',23)+'Enter the museum</a></div><div class="est">Est. 25 May 2025</div></section>'
}
function footer(){
 let ix=routeList.findIndex(r=>r[0]===room),prev=routeList[ix-1],next=routeList[(ix+1)%routeList.length];
 if(room==='story')return '';
 return '<footer><a href="#'+prev[0]+'"><small>Previous room</small><span>'+prev[1]+'</span></a><a href="#'+next[0]+'"><small>'+(next[0]==='home'?'Start again':'Next room')+'</small><span>'+next[1]+'</span></a></footer>'
}
function route(){
 if(panel.open)panel.close();if(viewer.open)closeView();
 clearInterval(countTimer);stopPreview();stopBears();
 const [path,key]=location.hash.slice(1).split('/');
 if(path==='story'&&key)chapter=Math.max(0,chapters.findIndex(row=>slugFor(row[0])===key));
 if(path==='flowers'&&key)flowerIndex=Math.max(0,blooms.findIndex(row=>slugFor(row[4])===key));
 let entry=routeList.find(r=>r[0]===path)||routeList[0];room=entry[0];renderNav();
 document.body.classList.remove('entering');document.body.classList.toggle('foyer',room==='home');
 main.innerHTML=room==='home'?entrance():'<div class="page '+room+'">'+entry[3]()+footer()+'</div>';
 document.title=room==='home'?'The Museum of Us · Nawaz & Yusra':entry[1]+' · The Museum of Us';
 window.scrollTo(0,0);
 if(room==='album')fillAlbum();if(room==='booth')setScene(scene);if(room==='near'){startBears(moving);days();countTimer=setInterval(days,30000)}
}
function navigate(id){
 if(panel.open)panel.close();
 if(id===room){window.scrollTo({top:0,behavior:moving?'smooth':'instant'});return}
 if(room==='home'&&id!=='home'&&moving){if(document.body.classList.contains('entering'))return;document.body.classList.add('entering');setTimeout(()=>location.hash=id,565)}
 else location.hash=id
}
window.addEventListener('hashchange',route);
const pid=n=>'p'+String(n).padStart(3,'0'),vid=n=>'v'+String(n).padStart(3,'0');
const pic=(n,small=false)=>'<img src="'+(small?'thumb':'img')+'/'+pid(n)+'.webp" alt="'+collection[pid(n)].title+'">';
const slugFor=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
function keepAddress(path){
 try{history.replaceState(null,'','#'+path)}catch{}
}
function framed(nums,cap){
 return '<figure class="mount"><button class="gilt" data-set="'+nums.map(pid).join(',')+'">'+pic(nums[0])+(nums.length>1?'<span class="qty">'+icon('photo',16)+nums.length+'</span>':'')+'</button><figcaption class="script">'+cap+'</figcaption></figure>'
}
function picturesFor(date){
 const row=chapters.find(c=>c[0]===date);
 return row?row.slice(4).filter(Boolean).map(pid):[];
}
function memoryLinks(date,fromFlowers=false){
 const ids=picturesFor(date),film=chapterFilms[date];
 const links=[];
 if(ids.length>1)links.push('<button data-set="'+ids.join(',')+'">'+icon('photo',17)+'View '+ids.length+' photos</button>');
 if(film)links.push('<button data-set="'+film+'">'+icon('play',15)+'Play video · '+timeText(collection[film].duration)+'</button>');
 if(date==='7 November 2026')links.push('<a href="#booth">'+icon('film',17)+'Visit the photobooth</a>');
 if(fromFlowers&&ids.length)links.push('<a href="#story/'+slugFor(date)+'">'+icon('book',17)+'Read this memory</a>');
 return links.length?'<div class="memoryLinks">'+links.join('')+'</div>':'';
}
// The watch is set to 6:12 for their six-month milestone on the twelfth.
function sixMonthsArt(caption){
 const ticks=Array.from({length:60},(_,i)=>'<path d="M0 -68v'+(i%5?3:8)+'" transform="rotate('+i*6+')" stroke-width="'+(i%5?1:2.3)+'"/>').join('');
 return `<figure class="gifts">
 <svg viewBox="0 0 460 378" role="img" aria-label="An illustration of a ring and a watch set to 6:12">
  <defs>
   <linearGradient id="goldMetal" x1="0" y1="0" x2=".91" y2="1">
    <stop stop-color="#71381f"/><stop offset=".18" stop-color="#ffecb6"/><stop offset=".38" stop-color="#b06c35"/><stop offset=".58" stop-color="#fff1bc"/><stop offset=".74" stop-color="#d5934a"/><stop offset=".91" stop-color="#885025"/><stop offset="1" stop-color="#ffe2a1"/>
   </linearGradient>
   <linearGradient id="velvet" x1="0" y1="0" x2="1" y2=".1"><stop stop-color="#321314"/><stop offset=".42" stop-color="#853931"/><stop offset="1" stop-color="#40191a"/></linearGradient>
   <radialGradient id="dial" cx=".37" cy=".32" r=".8"><stop stop-color="#fff8df"/><stop offset=".77" stop-color="#f1d3a5"/><stop offset="1" stop-color="#aa7244"/></radialGradient>
   <path id="glint" d="M0-16Q1-1 12 0Q1 1 0 16Q-1 1-12 0Q-1-1 0-16" fill="#ffebbb"/>
  </defs>
  <g fill="none" stroke="#c09762" stroke-width=".9">
   <ellipse cx="230" cy="189" rx="206" ry="155" opacity=".55"/>
   <ellipse cx="230" cy="189" rx="201" ry="150" stroke-dasharray="1 6" opacity=".7"/>
  </g>
  <g transform="translate(169 185) rotate(-16)">
   <rect x="-34" y="-164" width="68" height="328" rx="13" fill="url(#velvet)" stroke="#cc985f" stroke-width="1.4"/>
   <rect x="-28" y="-158" width="56" height="316" rx="9" stroke="#d6a26e" stroke-dasharray="4 5" fill="none"/>
   <g fill="url(#goldMetal)" stroke="#824727"><rect x="-42" y="-93" width="84" height="186" rx="9"/><rect x="85" y="-12" width="12" height="24" rx="4"/>
   <circle r="91"/><circle r="86" fill="none" stroke="#fff0b9"/><circle r="81" fill="#592f1a"/><circle r="76" fill="url(#dial)"/></g>
   <g stroke="#774330">${ticks}</g>
   <g fill="#692f21" font-family="Georgia,serif" font-size="12" text-anchor="middle">
    <text y="-42">XII</text><text y="52">VI</text><text x="49" y="4">III</text><text x="-49" y="4">IX</text>
    <text y="-19" font-size="10" letter-spacing=".9">N &amp; Y</text>
   </g>
   <g stroke="#582b20" stroke-linecap="round"><path d="M0 7V-37" stroke-width="4" transform="rotate(186)"/><path d="M0 10V-55" stroke-width="2.5" transform="rotate(72)"/></g>
   <circle r="5" fill="url(#goldMetal)" stroke="#8a4c25"/>
  </g>
  <g transform="translate(319 218) rotate(18)">
   <circle r="63" fill="none" stroke="#461e12" stroke-width="16"/>
   <circle r="63" fill="none" stroke="url(#goldMetal)" stroke-width="13"/>
   <circle r="59" fill="none" stroke="#fff3c8" stroke-opacity=".63"/>
   <path d="M-35-50L-15-69H15L35-50 0-57Z" fill="url(#goldMetal)"/>
   <g stroke="#aa6e4b" stroke-width="1.3" stroke-linejoin="round">
    <path d="M-29-85-15-99H15L29-85 0-54Z" fill="#ffe1cd"/>
    <path d="M-29-85H29L0-54Z" fill="#dfa28a"/><path d="M-11-85H11L0-54Z" fill="#fff8df"/>
    <path d="M-29-85-15-99-11-85 0-99 11-85 15-99 29-85ZM-11-85-15-99H0Z" fill="#fff7df"/>
   </g>
  </g>
  <g class="gift-glint"><use href="#glint" x="357" y="131"/></g>
  <g transform="translate(94,107) scale(.82)"><use class="gift-glint" href="#glint" style="animation-delay:-2s"/></g>
  <g transform="translate(284,75) scale(.52)"><use href="#glint"/></g>
  <g transform="translate(99,262) scale(.56)"><use href="#glint"/></g>
 </svg>
 <figcaption class="script">${caption}</figcaption></figure>`;
}

function storySpread(){
 const [date,title,para,cap,...n]=chapters[chapter];
 const art=date==='12 June 2026'?sixMonthsArt(cap):n[0]?framed(n,cap):'<div class="reflection"><img src="art/moon.svg" alt=""><span class="script">'+cap+'</span></div>';
 const later=date==='27 November 2025'
  ? '<aside class="later"><h2>Later, in the rickshaw</h2><p class="para">Jab hum dono rickshaw mein saath baithe the, tab jaake thodi himmat aayi. My heart was racing, my hands were shaking, aur meri hatheliyon pe itna paseena tha. I finally handed you the scarf. Aur socho, tab toh humne dating bhi shuru nahi ki thi. ❤</p></aside>' : '';
 const back=chapter?'<button class="outline" data-chapter="'+(chapter-1)+'">Previous</button>':'';
 const next=chapter<chapters.length-1?'<button class="gold" data-chapter="'+(chapter+1)+'">Next memory</button>':'<a href="#flowers" class="gold">Next · Flower room</a>';
 return '<section class="spread"><div class="storyArt">'+art+'</div><article><span class="eyebrow">'+date+'</span><h1>'+title+'</h1><p class="para">'+para+'</p>'+later+memoryLinks(date)+'<div class="actions">'+back+next+'</div></article></section>';
}
function stepper(){
 const back='<button class="stepper" aria-label="Go to previous memory" data-chapter="'+(chapter-1)+'" '+(chapter?'':'disabled')+'><svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true"><path d="m11 3-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
 const forward='<button class="stepper" aria-label="Go to next memory" data-chapter="'+(chapter+1)+'" '+(chapter===chapters.length-1?'disabled':'')+'><svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true"><path d="m5 3 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
 return back+'<span class="pageCount"><span>Memory </span>'+(chapter+1)+' of '+chapters.length+'</span>'+forward
}
function story(){return '<div class="storyTop"><button data-act="dates">'+icon('book')+' Choose a date</button><span id="count">'+stepper()+'</span></div><div class="line"><div style="width:'+((chapter+1)/chapters.length*100)+'%"></div></div><div id="spread" aria-live="polite">'+storySpread()+'</div>'}
function setChapter(i){
 if(i<0||i>=chapters.length)return;
 chapter=i;keepAddress('story/'+slugFor(chapters[i][0]));if(panel.open)panel.close();$('#spread').innerHTML=storySpread();$('#count').innerHTML=stepper();$('.line div').style.width=((chapter+1)/chapters.length*100)+'%';window.scrollTo(0,0)
}
function dates(){
 modal('Choose a date',chapters.map(([d,t],i)=>'<button class="dateRow '+(chapter===i?'selected':'')+'" data-chapter="'+i+'"><span>'+d+'</span><strong>'+t+'</strong></button>').join(''))
}
let flowerIndex=0;
function bloom(){
 const [n,date,title,note]=blooms[flowerIndex];
 const ids=[...new Set([pid(n),...picturesFor(date)])];
 return '<div class="flowerPiece"><figure class="bloom"><button data-set="'+ids.join(',')+'">'+pic(n)+'</button></figure><article><span class="eyebrow">'+date+'</span><h2>'+title+'</h2><p class="para">'+note+'</p>'+memoryLinks(date,true)+'</article></div>'
}
function flowers(){
 const choices=blooms.map(([n,d,t,note,label],i)=>'<button data-flower="'+i+'" aria-pressed="'+(i===flowerIndex)+'" aria-label="'+t+'"><span class="bud">'+pic(n,true)+'</span><span>'+label+'</span></button>').join('');
 return '<div class="heading"><h1>The flower <i>room</i></h1><button class="outline" data-filter="flowers">'+icon('flower')+'All the flowers</button></div><div class="flowerChoices" role="group" aria-label="Flower memories">'+choices+'</div><div id="bloom" aria-live="polite">'+bloom()+'</div>';
}
function showFlower(i){
 flowerIndex=i;keepAddress('flowers/'+slugFor(blooms[i][4]));
 $('#bloom').innerHTML=bloom();
 $$('[data-flower]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
function booth(){
 return '<section class="boothLayout"><div class="filmStage"><div class="reel" id="reel"></div></div><article><span class="eyebrow">7 November 2026</span><h1>The <i>photobooth</i></h1><p class="lead">Just a few minutes behind a curtain. I could watch us here forever.</p><div class="scenes">'+scenes.map(([slug,title],i)=>'<button data-scene="'+i+'"><img src="film/'+slug+'.webp" alt=""><span>'+title+'</span></button>').join('')+'</div><div class="actions"><button class="gold" data-act="scene">'+icon('play',16)+'Watch this moment</button></div><div class="films"><span>Full films</span><button data-set="v026">'+icon('film',18)+'Film one</button><button data-set="v028">'+icon('film',18)+'Film two</button></div></article></section><div class="strips">'+[90,109,92].map(n=>'<button data-set="'+pid(n)+'">'+pic(n,true)+'</button>').join('')+'<p class="script">These still go everywhere with me.</p></div>'
}
function setScene(i){
 scene=i;let s=scenes[i];$('#reel').innerHTML='<video id="sceneVideo" muted playsinline loop preload="metadata" aria-label="'+s[1]+'" poster="film/'+s[0]+'.webp" src="film/'+s[0]+'.mp4"></video>';
 $$('[data-scene]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));playPreview()
}
function pocket(){
 return '<span class="eyebrow">Everywhere I go</span><h1>Things I <i>carry</i></h1><p class="lead">A little bit of you in all my ordinary days.</p><div class="shelf">'+objects.map(([n,name,where,desc])=>'<article><button class="stillLife" data-set="'+pid(n)+'">'+pic(n)+'</button><div><span class="eyebrow">'+where+'</span><h3>'+name+'</h3><p>'+desc+'</p></div></article>').join('')+'</div><button class="outline" data-filter="objects">'+icon('jewel')+'See all the keepsakes</button>'
}
const filters={all:'Everything',together:'Us',portraits:'Yusra',flowers:'Flowers',objects:'Keepsakes',distance:'Long distance',hearts:'Saved'};
let albumItems=[],order='early';
const dateOf=id=>collection[id].event||collection[id].date||'';
const formatDate=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const timeText=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function album(){
 return '<div class="heading"><h1>Our <i>gallery</i></h1><button class="outline" data-act="surprise">'+icon('spark')+'Surprise me</button></div><div class="filters">'+Object.entries(filters).map(([id,name])=>'<button class="chip" data-filter="'+id+'">'+(id==='hearts'?icon('heart',17):'')+name+'</button>').join('')+'</div><div class="tools"><div class="typeFilter"><button data-kind="all">All</button><button data-kind="p">Photos</button><button data-kind="v">Videos</button></div><span id="total"></span><select id="monthJump" aria-label="Jump to a month" hidden></select><button id="sort" data-act="sort"></button></div><div id="gallery"></div>'
}
function fillAlbum(){
 albumItems=Object.keys(collection).filter(id=>(filter==='all'||(filter==='hearts'?hearts.has(id):collection[id].group===filter||collection[id].tags?.includes(filter)))&&(mediaKind==='all'||id[0]===mediaKind));
 albumItems.sort((a,b)=>dateOf(a)&&dateOf(b)?(order==='early'?1:-1)*dateOf(a).localeCompare(dateOf(b)):Number(!dateOf(a))-Number(!dateOf(b)));
 const pinned=order==='early'&&['all','together'].includes(filter)&&albumItems.includes('p108');
 if(pinned)albumItems=['p108',...albumItems.filter(x=>x!=='p108')];
 $('#total').textContent=albumItems.length+' '+(albumItems.length===1?'memory':'memories');
 $('#sort').textContent=order==='early'?'Oldest first':'Newest first';
 $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.filter));$$('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===mediaKind));
 let groups={};albumItems.forEach(id=>{let s=dateOf(id).slice(0,7)||'more';if(pinned&&id==='p108')s='cover';if(s.startsWith('2025-'))s='year25';(groups[s]??=[]).push(id)});
 const monthName=g=>g==='more'?'More memories':g==='year25'?'2025':new Date(g+'-01T00:00:00Z').toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
 const jump=$('#monthJump'),months=Object.keys(groups).filter(g=>g!=='cover');
 jump.hidden=months.length<2;
 jump.innerHTML='<option value="">Jump to…</option>'+months.map(g=>'<option value="'+g+'">'+monthName(g)+'</option>').join('');
 jump.onchange=()=>{
   const dest=jump.value&&$('#month-'+jump.value);
   if(!dest)return;
   jump.value='';
   dest.focus({preventScroll:true});
   dest.scrollIntoView({behavior:moving?'smooth':'instant',block:'start'})
 };
 $('#gallery').innerHTML=(pinned?'<button class="albumCover" data-open="p108" aria-label="Open You and me">'+pic(108)+'<span class="coverText"><span class="eyebrow">Nawaz &amp; Yusra</span><strong>You &amp; <i>me.</i></strong><span class="script">I love every picture of us.</span><span class="outline">Open album</span></span></button>':'')+Object.entries(groups).filter(([g])=>g!=='cover').map(([g,ids])=>'<section class="month" id="month-'+g+'" tabindex="-1"><h2>'+monthName(g)+'</h2><div class="mosaic">'+ids.map(id=>{
 const m=collection[id],video=id[0]==='v';
 return '<button class="tile '+(m.width>m.height*1.15?'wide':'')+(m.event==='2026-03-17'||['p142','p145','p133'].includes(id)?' fullTile':'')+'" data-open="'+id+'" aria-label="'+(video?'Play ':'Open ')+m.title+'"><img src="thumb/'+id+'.webp" loading="lazy" alt="">'+(video?'<span class="qty">'+icon('play',13)+' '+timeText(m.duration)+'</span>':'')+(hearts.has(id)?'<span class="liked">'+icon('heart')+'</span>':'')+'</button>'
 }).join('')+'</div></section>').join('')||'<div class="empty">'+icon('heart',38)+'<p>'+(filter==='hearts'&&!hearts.size?'Tap the heart on a memory to save it here on this device.':'No memories in this selection.')+'</p><button class="outline" data-act="reset">See everything</button></div>'
}
function focusMedia(ids,index=0,start=0){
 stopPreview();viewerItems=ids;shown=index;renderView(start);if(!viewer.open)viewer.showModal();viewer.scrollTop=0
}
function star(id){
 let on=hearts.has(id),btn=$('[data-act="star"]');
 btn.setAttribute('aria-pressed',on);btn.title=on?'Remove from saved':'Save memory';btn.setAttribute('aria-label',btn.title)
}
function renderView(start=0){
 let id=viewerItems[shown],m=collection[id],video=id[0]==='v';angle=0;
 let d=m.event?(m.label||'Our photobooth')+' · '+formatDate(m.event):m.date?'Gallery date · '+formatDate(m.date):filters[m.group];
 viewer.innerHTML='<div class="viewerInner"><div class="bar"><span>'+d+'</span><div>'+(video?'':'<button class="icon" data-act="rotate" aria-label="Rotate photograph">'+icon('rotate')+'</button>')+'<button class="icon" data-act="star">'+icon('heart')+'</button><button class="icon" data-act="close" aria-label="Close memory">'+icon('close')+'</button></div></div><div class="full">'+(video?'<video controls autoplay playsinline poster="thumb/'+id+'.webp" src="film/'+id+'.mp4"></video>':'<img alt="'+m.title+'" src="img/'+id+'.webp">')+'</div><div class="viewNote"><h3>'+m.title+'</h3>'+(m.note?'<p>'+m.note+'</p>':'')+'</div>'+(viewerItems.length>1?'<div class="paging"><button data-step="-1" class="outline">Previous</button><span>'+(shown+1)+' / '+viewerItems.length+'</span><button data-step="1" class="outline">Next</button></div>':'')+'</div>';
 star(id);if(video){let clip=$('#viewer video');clip.onplay=clip.onpause=clip.onended=clip.onvolumechange=clip.onerror=syncMusic;if(start>0)clip.onloadedmetadata=()=>clip.currentTime=start;clip.play().catch(()=>{})}else syncMusic();
 if(viewer.open){viewer.scrollTop=0;$('#viewer [data-act="close"]').focus({preventScroll:true})}
}
function nextMedia(n){if(viewerItems.length<2)return;shown=(shown+n+viewerItems.length)%viewerItems.length;renderView()}
function closeView(){if(viewer.open)viewer.close()}
viewer.onclose=()=>{viewer.innerHTML='';if(room==='album'&&filter==='hearts')fillAlbum();else if(room==='album'){for(let el of $$('.tile')){const badge=el.querySelector('.liked'),on=hearts.has(el.dataset.open);if(on&&!badge)el.insertAdjacentHTML('beforeend','<span class="liked">'+icon('heart')+'</span>');if(badge&&!on)badge.remove()}}syncMusic();playPreview()};
function rotate(){let el=$('.full img');if(!el)return;angle=(angle+90)%360;let w=el.parentElement.clientWidth,h=el.parentElement.clientHeight;el.style.cssText='max-width:none;width:'+(angle%180?h:w)+'px;height:'+(angle%180?w:h)+'px;transform:rotate('+angle+'deg)'}


const comforts=[['hug','A hug','Thoda aur paas, Jaanuu. I missed this so much.'],['forehead','Forehead kiss','A little kiss on your forehead. I’m proud of you, bachuu.'],['cheek','Cheek kiss','One for each cheek. Ab blush karne ki meri baari hai 🤭'],['lift','Godi mein aa jao','Bas, ab thodi der aise hi rehne do. I’ve missed having you in my arms.']];
function near(){
 return '<section class="nearLayout"><div><span class="eyebrow">Hugs &amp; kisses</span><h1>Come a little <i>closer.</i></h1><div class="counters"><div><strong id="met"></strong><span>since we met<br>25 May 2025</span></div><div><strong id="love"></strong><span>since I asked you out<br>12 December 2025</span></div></div><p class="para">Pick one, madam ji. Tap again for another.</p><div class="actions">'+comforts.map(([id,t])=>'<button class="chip" data-hug="'+id+'">'+t+'</button>').join('')+'</div></div><div class="cuddle"><div id="bearStage"><canvas id="teddies" width="920" height="660" role="img" aria-label="Two little bears, ready for a hug"></canvas></div><p id="hugNote" aria-live="polite" class="script">A little closer, Jaanuu?</p></div></section>'
}
function days(){
 let date=new Date(new Date().getTime()+19800000).toISOString().slice(0,10);
 const since=s=>Math.floor((Date.parse(date)-Date.parse(s))/86400000)+' days';
 $('#met').textContent=since('2025-05-25');$('#love').textContent=since('2025-12-12')
}
function cuddle(id){
 playBearAction(id,moving);
 $$('[data-hug]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hug===id));$('#hugNote').textContent=comforts.find(t=>t[0]===id)[2]
}
function letter(){
 return '<section class="post"><span class="eyebrow">For my moon</span><h1>One last <i>thing.</i></h1><button class="envelope" data-act="read" aria-label="Open the letter"><span class="inside">Dear Yusra,</span><span class="flap"></span><span class="wax">N</span></button><button class="gold" data-act="read">'+icon('mail')+'Open my letter</button></section>'
}
function readLetter(){
 let post=$('.post');if(!post||post.classList.contains('opening'))return;
 post.classList.add('opening');
 setTimeout(()=>{if(!post.isConnected)return;
 post.outerHTML='<article class="paper"><div class="letterFlourish">'+icon('moon',38)+'</div><h1>'+message[0]+'</h1>'+message.slice(1).map(t=>'<p>'+t+'</p>').join('')+'<p class="signature">Yours,<br>Nawaz ❤</p></article><section class="future"><span class="eyebrow">To be continued</span><h2>Our next <i>photograph.</i></h2><p class="lead">I’m saving this spot for January. And that hug.</p><div class="await">'+icon('heart',41)+'</div><a href="#story" data-restart="true" class="outline">Relive our story</a></section>';window.scrollTo(0,0)
 },moving?740:0)
}

const actions={
 close:()=>viewer.open?closeView():panel.close(),dates,read:readLetter,rotate,
 scene:()=>focusMedia([vid(scenes[scene][2])],0,scenes[scene][3]),
 sort:()=>{order=order==='early'?'late':'early';fillAlbum()},
 reset:()=>{filter=mediaKind='all';fillAlbum()},
 surprise:()=>{let ids=albumItems.length?albumItems:Object.keys(collection);focusMedia([...ids],Math.floor(Math.random()*ids.length))},
 star:()=>{let id=viewerItems[shown];if(hearts.has(id))hearts.delete(id);else hearts.add(id);save('hearts',[...hearts]);star(id)}
};
document.addEventListener('click',ev=>{
 const a=ev.target.closest('button,a');
 if(!a){if(ev.target===panel){let r=panel.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)panel.close()}return}
 const d=a.dataset;
 if(a.tagName==='A'&&a.hash&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();if(d.restart||a.classList.contains('ticket'))chapter=0;
 if(a.hash==='#album'&&room!=='album'){filter='all';mediaKind='all';order='early'}
 navigate(a.hash.slice(1));return}
 if(d.act)actions[d.act]();
 if(d.chapter){
   const step=a.classList.contains('stepper')?a.getAttribute('aria-label'):'';
   setChapter(+d.chapter);
   if(step){
    const target=$('#count [aria-label="'+step+'"]:not(:disabled)')||$('#count button:not(:disabled)');
    target?.focus({preventScroll:true})
   }else if(a.classList.contains('dateRow'))$('[data-act="dates"]').focus({preventScroll:true})
 }
 if(d.set)focusMedia(d.set.split(','));
 if(d.open)focusMedia([...albumItems],albumItems.indexOf(d.open));
 if(d.filter){filter=d.filter;if(room==='album')fillAlbum();else {mediaKind='all';order='early';navigate('album')}}
 if(d.kind){mediaKind=d.kind;fillAlbum()}
 if(d.scene)setScene(+d.scene);
 if(d.flower)showFlower(+d.flower);
 if(d.step)nextMedia(+d.step);
 if(d.hug)cuddle(d.hug);
 if(d.muse){museIndex=(museIndex+1)%portraits.length;$('#portrait').innerHTML=portrait()}
});
document.addEventListener('keydown',e=>{
 if(panel.open||e.target.tagName==='VIDEO'||['INPUT','SELECT'].includes(e.target.tagName))return;
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
 let n=e.key==='ArrowRight'?1:-1;
 if(viewer.open)nextMedia(n);else if(room==='story')setChapter(chapter+n);else if(room==='flowers')showFlower((flowerIndex+n+blooms.length)%blooms.length);else if(room==='booth')setScene((scene+n+scenes.length)%scenes.length)
 }
});
let finger;
document.addEventListener('touchstart',e=>{finger=e.touches.length===1&&e.target.tagName!=='VIDEO'?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
document.addEventListener('touchend',e=>{
 if(!finger||panel.open)return;
 let dx=e.changedTouches[0].clientX-finger[0],dy=e.changedTouches[0].clientY-finger[1];finger=null;
 if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6){let i=dx<0?1:-1;if(viewer.open)nextMedia(i);else if(room==='story')setChapter(chapter+i);else if(room==='flowers')showFlower((flowerIndex+i+blooms.length)%blooms.length)}
},{passive:true});
$('#lights').innerHTML=Array.from({length:53},()=>{let r=Math.random,s=1+r()*2.1;return '<b style="left:'+r()*100+'%;top:'+r()*110+'%;width:'+s+'px;height:'+s+'px;--sway:'+(r()*100-50)+'px;animation-duration:'+(8+r()*12)+'s;animation-delay:-'+r()*20+'s"></b>'}).join('');


const portraits=[
 [99,104,76,'My favourite <i>colour.</i>','It used to be just brown. Then I looked into your eyes and somehow it ended up being my favourite colour. And my wallpaper.'],
 [96,114,98,'There it <i>is.</i>','That little smile right before you start laughing. Aapko pata bhi hai mai kitna blush karta hoon when you smile at me like that?'],
 [91,40,79,'One more <i>fit check?</i>','You send me a picture of your outfit and I end up looking at your face for ten minutes. Phir main poochta hoon, can I save it? 🤭'],
 [101,102,100,'A little <i>sunshine.</i>','Sometimes when I miss you I open your picture and give you a tiny kiss through the screen. Haan, kabhi kabhi profile picture ko bhi.'],
 [3,44,55,'The way you <i>care.</i>','You always remember to ask how I’m doing. And the way you get protective when someone says something about me? I love being your person, Yusra.']
];
let museIndex=0;
function portrait(){
 let [n,left,right,title,para]=portraits[museIndex];
 return '<section class="portraits"><div class="triptych">'+[left,n,right].map(k=>'<button data-set="'+[k,...[left,n,right].filter(v=>v!==k)].map(pid).join(',')+'">'+pic(k)+'</button>').join('')+'</div><h1>'+title+'</h1><p class="para">'+para+'</p></section>'
}
function muse(){
 return '<div class="eyebrow">Through my eyes</div><div id="portrait" aria-live="polite">'+portrait()+'</div><div class="actions"><button class="gold" data-muse="next">'+icon('spark')+'One more</button><button class="outline" data-filter="portraits">'+icon('photo')+'All your pictures</button></div>'
}
updateMotion();route();
