/* 藤江　未来に向かう君へ　両サイト共通の読書画面 */
(()=>{
'use strict';
const manga=document.getElementById('manga');
if(!manga || document.getElementById('fj-book-reader') || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
const names=['表紙','給食室','説明会','面接','入社後'];
const alt=["給食をつくる仕事に出会った、わたしの就活物語。","自校式給食の厨房と、両国本社へ向かう栄養士志望の学生。","会社説明会で先輩から研修や同期の話を聞き、藤江で働きたいと思う。","面接で「おかわりしたくなる給食を作りたい」と伝え、内定。","入社式から新人研修を経て学校の給食室へ。カレーをおかわりする子どもの声。"];
const files=["https://www.fujinoe.com/dcms_media/image/fj-manga-v3-00_cover.webp","https://www.fujinoe.com/dcms_media/image/fj-manga-v3-01_kitchen.webp","https://www.fujinoe.com/dcms_media/image/fj-manga-v3-02_briefing.webp","https://www.fujinoe.com/dcms_media/image/fj-manga-v3-03_interview.webp","https://www.fujinoe.com/dcms_media/image/fj-manga-v3-04_school_lunch.webp"];
const css=document.createElement('style');
css.textContent="html.fbr-locked,html.fbr-locked body{overflow:hidden!important;overscroll-behavior:none!important}\n#fj-book-reader{--amber:#ffad63;--black:#101923;--pad:clamp(12px,3vw,36px);position:fixed;inset:0;margin:0;border:none;border-radius:0;box-shadow:none;padding:0;width:100%;height:100vh;height:100dvh;max-width:none;max-height:none;color:#fdfbf8;background:var(--black);font:500 15px/1.45 -apple-system,BlinkMacSystemFont,\"Hiragino Kaku Gothic ProN\",\"Noto Sans JP\",\"Yu Gothic\",sans-serif;letter-spacing:.02em;text-align:left;overflow:hidden;overscroll-behavior:none;isolation:isolate;color-scheme:dark}\n#fj-book-reader::backdrop{background:#101923}\n#fj-book-reader[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}\n#fj-book-reader:not([open]),#fj-book-reader [hidden]{display:none!important}\n#fj-book-reader *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n#fj-book-reader :is(button,output,span,div,small,strong){margin:0;border:0;line-height:inherit;letter-spacing:inherit;font-family:inherit}\n#fj-book-reader button{position:relative;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;gap:7px;min-height:44px;min-width:44px;border-radius:12px;text-decoration:none;cursor:pointer;appearance:none;color:inherit;font-weight:600;font-size:14px;background:transparent;box-shadow:none;touch-action:manipulation;white-space:nowrap;padding:0 10px;transition:background-color .15s ease,color .15s ease}\n#fj-book-reader button:disabled{opacity:.34;cursor:default}\n#fj-book-reader button:focus-visible{outline:3px solid var(--amber);outline-offset:-2px}\n#fj-book-reader button[aria-pressed=true],#fj-book-reader button[aria-expanded=true]{background:#ffffff14;color:var(--amber)}\n#fj-book-reader svg{display:block;flex:none;width:22px;height:22px;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;fill:none}\n#fj-book-reader .fbr-top,#fj-book-reader .fbr-controls{background:#111b26;display:flex;align-items:center;gap:10px;z-index:3;padding:8px var(--pad);padding-left:max(var(--pad),env(safe-area-inset-left));padding-right:max(var(--pad),env(safe-area-inset-right))}\n#fj-book-reader .fbr-top{padding-top:calc(8px + env(safe-area-inset-top));border-bottom:1px solid #ffffff12}\n#fj-book-reader .fbr-brand{color:var(--amber);flex:none}\n#fj-book-reader .fbr-brand svg{width:26px;height:26px}\n#fj-book-reader .fbr-title{flex:1;min-width:0;color:#fff;font-size:17px;font-weight:700;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n#fj-book-reader .fbr-actions{display:flex;align-items:center;gap:4px}\n#fj-book-reader [data-book=close]{width:44px;border:1px solid #ffffff35;border-radius:50%;background:#ffffff09;margin-left:10px}\n#fj-book-reader .fbr-stage{position:relative;display:grid;place-items:center;min-height:0;min-width:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;background:radial-gradient(ellipse at center,#243441,#0d151f 90%);cursor:grab}\n#fj-book-reader .fbr-stage:active{cursor:grabbing}\n#fj-book-reader .fbr-book{display:flex;flex-flow:row nowrap;position:absolute;top:50%;left:50%;transform-origin:center center;box-shadow:0 7px 28px #0007,0 2px 6px #0005;pointer-events:none}\n#fj-book-reader .fbr-leaf{position:relative;display:block;height:100%;flex:1;min-width:0;background:#fefdf9}\n#fj-book-reader img{display:block;position:static;height:100%;width:100%;max-height:100%;max-width:100%;object-fit:contain;padding:0;margin:0;border:0;border-radius:0;box-shadow:none;opacity:1;pointer-events:none}\n#fj-book-reader .fbr-leaf+.fbr-leaf:before{content:\"\";position:absolute;inset:0 auto 0 0;width:5%;box-shadow:-1px 0 0 #46311c35;background:linear-gradient(to right,#49271320,transparent);pointer-events:none}\n#fj-book-reader .fbr-wait:after{content:\"読み込み中…\";display:grid;place-items:center;position:absolute;inset:0;color:#495564;background:#fffdf9;font-size:14px}\n#fj-book-reader .fbr-alert{position:absolute;z-index:4;bottom:8px;padding:6px 16px;border-radius:12px;color:white;background:#213343;box-shadow:0 2px 8px #0006}\n#fj-book-reader .fbr-alert button{color:var(--amber)}\n#fj-book-reader .fbr-controls{justify-content:space-between;border-top:1px solid #ffffff12;padding-bottom:calc(8px + env(safe-area-inset-bottom));min-width:0}\n#fj-book-reader .fbr-controls button{font-size:15px;gap:5px;min-width:80px}\n#fj-book-reader .fbr-controls button:not(:disabled){color:var(--amber)}\n#fj-book-reader .fbr-progress{flex:1;max-width:305px;text-align:center}\n#fj-book-reader output{color:#fff;display:block;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n#fj-book-reader .fbr-ticks{display:flex;gap:4px;margin:7px auto 0;max-width:180px}\n#fj-book-reader .fbr-ticks i{flex:1;border-radius:4px;height:3px;background:#ffffff30}\n#fj-book-reader .fbr-ticks .seen{background:#ffc48880}\n#fj-book-reader .fbr-ticks .reading{background:var(--amber)}\n#fj-book-reader .fbr-tray{display:flex;align-items:flex-start;justify-content:center;position:absolute;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);gap:clamp(2px,1.6vw,18px);padding:16px 10px 10px;width:min(100%,670px);background:#172737;box-shadow:0 10px 36px #0008;border-radius:12px;z-index:4;max-height:95%;overflow:auto}\n#fj-book-reader .fbr-tray button{flex:1;min-width:0;flex-direction:column;padding:4px;font-size:13px;gap:8px}\n#fj-book-reader .fbr-tray img{width:100%;height:auto;max-height:30vh;aspect-ratio:1055/1491;outline:2px solid transparent;outline-offset:1px;border-radius:2px}\n#fj-book-reader .fbr-tray [aria-current]{color:var(--amber)}\n#fj-book-reader .fbr-tray [aria-current] img{outline-color:var(--amber)}\n#fj-book-reader .fbr-tray [aria-current]:focus-visible{outline:none}\n#fj-book-reader .fbr-tray [aria-current]:focus-visible img{outline-color:white}\n#fj-book-reader .fbr-hint{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:12px;color:#d4dbe2;pointer-events:none}\n#fj-book-reader.fbr-focus .fbr-top,#fj-book-reader.fbr-focus .fbr-controls{position:absolute;visibility:hidden;pointer-events:none}\n#fj-book-reader.fbr-focus .fbr-stage{grid-row:1/-1}\n#fj-book-reader.fbr-focus [data-book=close]{visibility:visible;pointer-events:auto;position:fixed;top:calc(7px + env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));background:#142332ba;color:white}\n#fj-book-reader.fbr-focus .fbr-hint{display:none}\n@media(hover:hover){#fj-book-reader button:hover:not(:disabled){background-color:#ffffff15;color:var(--amber)}}\n@media(max-width:760px){\n #fj-book-reader .fbr-top,#fj-book-reader .fbr-controls{gap:3px;padding-inline:8px;padding-inline:max(8px,env(safe-area-inset-left)) max(8px,env(safe-area-inset-right))}\n #fj-book-reader .fbr-top{padding-top:calc(6px + env(safe-area-inset-top));padding-bottom:6px}\n #fj-book-reader .fbr-brand{margin:0 5px}\n #fj-book-reader .fbr-brand svg{width:21px;height:21px}\n #fj-book-reader .fbr-title{font-size:clamp(13px,3.9vw,16px)}\n #fj-book-reader .fbr-actions{gap:1px}\n #fj-book-reader .fbr-actions span{display:none}\n #fj-book-reader .fbr-actions button{padding:0}\n #fj-book-reader [data-book=close]{margin-left:4px}\n #fj-book-reader .fbr-controls button{padding:0 6px;min-width:70px;font-size:14px}\n #fj-book-reader output{font-size:13px}\n #fj-book-reader .fbr-ticks{max-width:120px}\n #fj-book-reader .fbr-hint{font-size:12px;bottom:8px}\n #fj-book-reader .fbr-tray button{font-size:11px}\n}\n@media(max-height:510px){\n #fj-book-reader .fbr-top,#fj-book-reader .fbr-controls{padding-top:0;padding-bottom:0}\n #fj-book-reader .fbr-top{padding-top:env(safe-area-inset-top)}\n #fj-book-reader .fbr-controls{padding-bottom:env(safe-area-inset-bottom)}\n #fj-book-reader .fbr-actions span,#fj-book-reader .fbr-brand{display:none}\n #fj-book-reader .fbr-ticks{margin-top:3px}\n}\n@media(prefers-reduced-motion:reduce){#fj-book-reader *{animation:none!important;transition:none!important}}\n#fj28 #manga [data-open-fj-book],#manga.fg-section [data-open-fj-book]{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:28px;padding:12px 26px;border:0;margin:18px auto;background:#124c68;color:white;font:700 16px/1.5 \"Hiragino Kaku Gothic ProN\",\"Noto Sans JP\",\"Yu Gothic\",sans-serif;cursor:pointer;box-shadow:0 4px 12px #153e5921;touch-action:manipulation}\n#fj28 #manga [data-open-fj-book]:hover,#manga.fg-section [data-open-fj-book]:hover{background:#0c3a54}\n#manga [data-open-fj-book] svg{width:21px;height:21px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linejoin:round;stroke-linecap:round}\n";
document.head.appendChild(css);
const d=document.createElement('dialog');
d.id='fj-book-reader';
d.setAttribute('aria-labelledby','fbr-title');
d.lang='ja';
const symbols={
 book:'M12 6C9 4 6 3.5 2 4v15c4-.5 7 .1 10 2 3-1.9 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v15',
 prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',close:'M6 6l12 12M6 18 18 6',
 index:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 mode:'M7 2.5h10a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V4A1.5 1.5 0 0 1 7 2.5Z',
 zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6M7 10h6M10 7v6',
 fit:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6M7 10h6'
};
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[k]+'"/></svg>';
function action(key,text,icon=key){
 const label=text?'<span>'+text+'</span>':'';
 const name=text||'閉じる';
 return '<button type="button" data-book="'+key+'" title="'+name+'" aria-label="'+name+'">'+(key==='next'?label+svg(icon):svg(icon)+label)+'</button>';
}
d.innerHTML='<div class="fbr-top"><span class="fbr-brand">'+svg('book')+'</span><strong id="fbr-title" class="fbr-title">未来に向かう君へ</strong><div class="fbr-actions">'+action('index','ページ一覧')+action('mode','1ページ')+action('zoom','拡大')+action('close','')+'</div></div>'+
 '<div class="fbr-stage" role="group" aria-label="漫画。左右にスワイプ、または矢印キーでページ移動。ダブルタップで拡大。"><div class="fbr-book"></div><div class="fbr-alert" role="status" hidden>読み込みに失敗しました。<button type="button" data-book="retry">再読み込み</button></div><div class="fbr-hint"></div></div>'+
 '<div class="fbr-controls">'+action('prev','前へ')+'<div class="fbr-progress"><output aria-live="polite" aria-atomic="true"></output><div class="fbr-ticks" aria-hidden="true">'+names.map(()=>'<i></i>').join('')+'</div></div>'+action('next','次へ')+'</div>';
document.body.appendChild(d);
const get=s=>d.querySelector(s),btn=s=>get('[data-book="'+s+'"]');
const stage=get('.fbr-stage'),paper=get('.fbr-book'),hint=get('.fbr-hint'),alert=get('.fbr-alert'),ticks=[...d.querySelectorAll('.fbr-ticks i')];
const tray=document.createElement('div');tray.className='fbr-tray';tray.id='fbr-thumbs';tray.hidden=true;
tray.setAttribute('role','group');tray.setAttribute('aria-label','ページ一覧');
stage.appendChild(tray);
btn('index').setAttribute('aria-controls',tray.id);
btn('index').setAttribute('aria-expanded','false');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const narrow=()=>innerWidth<800||innerWidth<innerHeight*1.03;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let page=0,one=false,wide=false,zoom=1,dx=0,dy=0,w=0,h=0,anchor=null,scrollX0=0,scrollY0=0,first=0,last=0,tap=0,prevTap,raf,anim;
const fingers=new Map();
let start,base,swipe=0;
const expanded=()=>zoom>1.01;
const setIcon=(key,label,symbol)=>{
 const b=btn(key);if(b.title===label)return;
 b.title=label;b.setAttribute('aria-label',label);b.innerHTML=svg(symbol)+'<span>'+label+'</span>';
};
function image(n,mini=false){
 const pic=new Image();
 pic.alt=mini?'':alt[n];pic.width=1055;pic.height=1491;pic.draggable=false;
 if(!mini){
  pic.onload=()=>pic.parentElement?.classList.remove('fbr-wait');
  pic.onerror=()=>{if(paper.contains(pic)){pic.parentElement.classList.remove('fbr-wait');alert.hidden=false}};
 }
 pic.src=files[n];return pic;
}
function showTray(show,focus=false){
 clearTimeout(tap);prevTap=null;
 if(!show&&tray.contains(document.activeElement))btn('index').focus({preventScroll:true});
 if(show&&!tray.childElementCount)names.forEach((name,i)=>{
  const b=document.createElement('button');b.type='button';b.dataset.jump=i;
  b.setAttribute('aria-label',i?i+'ページ　'+name:name);b.append(image(i,true),name);tray.append(b);
 });
 for(const b of tray.children){
  if(+b.dataset.jump===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
 }
 tray.hidden=!show;btn('index').setAttribute('aria-expanded',String(show));
 if(focus)(show?tray.children[page]:btn('index')).focus({preventScroll:true});
}
function paint(offset=0){
 const maxX=Math.max(0,(w*zoom-stage.clientWidth)/2),maxY=Math.max(0,(h*zoom-stage.clientHeight)/2);
 dx=clamp(dx,-maxX,maxX);dy=clamp(dy,-maxY,maxY);
 paper.style.transform='translate(-50%,-50%) translate3d('+(dx+offset)+'px,'+dy+'px,0) scale('+zoom+')';
 setIcon('zoom',expanded()?'全体表示':'拡大',expanded()?'fit':'zoom');
 btn('zoom').setAttribute('aria-pressed',String(expanded()));
 hint.hidden=expanded()||stage.clientHeight-h<70;
}
function size(){
 const count=last-first+1;
 const gap=stage.clientWidth<600?0:14;
 const ratio=1055/1491*count;
 w=Math.min(stage.clientWidth-gap,Math.max(1,stage.clientHeight-gap)*ratio);h=w/ratio;
 paper.style.width=w+'px';paper.style.height=h+'px';
 paint();
}
function stepDelta(direction){return direction>0?last+1:first-1}
function cancelDrag(){
 fingers.clear();start=base=null;swipe=0;clearTimeout(tap);prevTap=null;
}
const warmed=new Map();
function warm(i){if(i<0||i>4||warmed.has(i)||navigator.connection?.saveData)return;const x=new Image();x.fetchPriority='low';x.src=files[i];warmed.set(i,x)}
function show(n,dir=0){
 if(n<0||n>4||!d.open)return;
 cancelDrag();showTray(false);alert.hidden=true;
 page=n;wide=!narrow()&&!one;
 first=wide&&page>0?(page%2?page:page-1):page;
 last=wide&&page>0?first+1:first;
 btn('mode').hidden=narrow();
 setIcon('mode',one?'見開き':'1ページ',one?'book':'mode');
 const content=[];
 for(let i=first;i<=last;i++){
   const el=document.createElement('div');el.className='fbr-leaf fbr-wait';el.appendChild(image(i));content.push(el);
 }
 paper.replaceChildren(...content);
 zoom=1;dx=dy=0;size();
 get('output').textContent=first===0?'表紙　/　本文4ページ':first===last?first+' / 4 ページ':first+'–'+last+' / 4 ページ';
 ticks.forEach((t,i)=>t.className=i<first?'seen':i<=last?'reading':'');
 const active=document.activeElement;
 btn('prev').disabled=first===0;btn('next').disabled=last===4;
 if(!d.contains(active)||active.disabled||active.hidden)btn(d.classList.contains('fbr-focus')?'close':first===0?'next':'prev').focus({preventScroll:true});
 hint.textContent=matchMedia('(pointer:coarse)').matches?'左右にスワイプ　·　ダブルタップで拡大':'左右のキーで移動　·　ダブルクリックで拡大';
 anim?.cancel();
 if(dir&&!reduce.matches&&paper.animate)anim=paper.animate([{translate:(dir*28)+'px 0',opacity:.68},{translate:'0 0',opacity:1}],{duration:180,easing:'ease-out'});
 if(last<4)warm(last+1);if(wide&&last===0)warm(2);
}
function turn(direction){
 const next=stepDelta(direction);
 if(next>=0&&next<5)show(next,direction);else paint();
}
function readingMode(toggle){
 d.classList.toggle('fbr-focus',toggle);
 if(toggle)btn('close').focus({preventScroll:true});
 size();
}
function open(n,trigger){
 if(d.open)return;
 anchor=trigger||document.activeElement;
 scrollX0=window.scrollX;scrollY0=window.scrollY;
 document.documentElement.classList.add('fbr-locked');
 d.classList.remove('fbr-focus');d.showModal();show(n);
 btn('close').focus({preventScroll:true});
}
d.addEventListener('close',()=>{
 cancelDrag();showTray(false);anim?.cancel();
 document.documentElement.classList.remove('fbr-locked');
 paper.replaceChildren();
 if(anchor?.isConnected)anchor.focus({preventScroll:true});
 window.scrollTo({top:scrollY0,left:scrollX0,behavior:'instant'});
 anchor=null;
});
d.addEventListener('cancel',e=>{
 if(!tray.hidden){e.preventDefault();showTray(false,true)}
});
function point(e){const r=stage.getBoundingClientRect();return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2}}
function flipZoom(p){
 showTray(false);
 if(expanded()){zoom=1;dx=dy=0}
 else{zoom=innerWidth<700?2.35:2;dx=(1-zoom)*p.x;dy=(1-zoom)*p.y}
 paint();
}
d.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 if(b.hasAttribute('data-jump')){show(+b.dataset.jump);btn('index').focus({preventScroll:true});return}
 switch(b.dataset.book){
 case 'close':d.close();break;
 case 'index':showTray(tray.hidden,true);break;
 case 'zoom':flipZoom({x:0,y:0});break;
 case 'mode':one=!one;show(page);break;
 case 'prev':turn(-1);break;
 case 'next':turn(1);break;
 case 'retry':show(page);break;
 }
});
d.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 const k=e.key;
 if(k==='Escape')return;
 if(k==='Tab'&&d.classList.contains('fbr-focus'))readingMode(false);
 if(!tray.hidden&&['ArrowLeft','ArrowRight'].includes(k)){
  e.preventDefault();const i=+(document.activeElement?.dataset.jump??page);
  tray.children[clamp(i+(k==='ArrowRight'?1:-1),0,4)].focus();return;
 }
 if(k==='ArrowLeft'||k==='PageUp')turn(-1);
 else if(k==='ArrowRight'||k==='PageDown')turn(1);
 else if(k==='Home')show(0);
 else if(k==='End')show(4);
 else if(k==='+'||k==='='||k==='-')flipZoom({x:0,y:0});
 else return;
 e.preventDefault();e.stopPropagation();
});
function pinch(){
 const [a,b]=[...fingers.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
}
function single(p){
 if(prevTap&&performance.now()-prevTap.time<300&&Math.hypot(prevTap.x-p.x,prevTap.y-p.y)<34){
  clearTimeout(tap);prevTap=null;flipZoom(p);return;
 }
 clearTimeout(tap);prevTap={...p,time:performance.now()};
 tap=setTimeout(()=>{
  prevTap=null;if(!d.open||!tray.hidden)return;
  if(Math.abs(p.x)>stage.clientWidth*.267){if(!expanded())turn(p.x>0?1:-1)}
  else readingMode(!d.classList.contains('fbr-focus'));
 },300);
}
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||e.target.closest('button,.fbr-tray,.fbr-alert')||fingers.size>=2)return;
 if(e.cancelable)e.preventDefault();
 if(!tray.hidden){showTray(false,true);return}
 stage.setPointerCapture(e.pointerId);
 const p=point(e);fingers.set(e.pointerId,p);
 if(fingers.size===1){start={...p,dx,dy,moved:false,pinched:false};swipe=0}
 else{clearTimeout(tap);prevTap=null;start.pinched=true;base={...pinch(),dx,dy,zoom};swipe=0}
});
stage.addEventListener('pointermove',e=>{
 if(!fingers.has(e.pointerId)||!start)return;
 const p=point(e);fingers.set(e.pointerId,p);
 if(fingers.size===2){
  const v=pinch();zoom=clamp(base.zoom*v.dist/base.dist,1,4);
  dx=v.x+(base.dx-base.x)*zoom/base.zoom;dy=v.y+(base.dy-base.y)*zoom/base.zoom;paint();return;
 }
 const x=p.x-start.x,y=p.y-start.y;
 if(Math.hypot(x,y)>7)start.moved=true;
 if(!start.moved)return;
 if(expanded()){dx=start.dx+x;dy=start.dy+y;paint()}
 else if(!start.pinched){swipe=Math.abs(x)>1.18*Math.abs(y)?x:0;paint(swipe*.42)}
});
function end(e){
 if(!fingers.has(e.pointerId)||!start)return;
 fingers.delete(e.pointerId);
 if(fingers.size){start={...[...fingers.values()][0],dx,dy,moved:true,pinched:true};return}
 const orig=start;start=null;
 if(e.type!=='pointerup'||orig.pinched){if(zoom<1.04)zoom=1;paint();return}
 if(!orig.moved){single(point(e));return}
 if(!expanded()&&Math.abs(swipe)>Math.min(65,stage.clientWidth*.115)){turn(swipe<0?1:-1);return}
 paint();
}
['pointercancel','pointerup','lostpointercapture'].forEach(k=>stage.addEventListener(k,end));
stage.addEventListener('wheel',e=>{
 if(!expanded()||!tray.hidden||e.ctrlKey)return;
 e.preventDefault();dx-=e.deltaX;dy-=e.deltaY;paint();
},{passive:false});
window.addEventListener('resize',()=>{
 if(!d.open)return;
 cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{if(!d.open)return;if(wide!==(!narrow()&&!one))show(page);else{btn('mode').hidden=narrow();size()}});
});
window.addEventListener('hashchange',()=>{if(d.open)d.close()});
const triggers='a[href="#manga"]';
document.querySelectorAll(triggers).forEach(a=>a.setAttribute('aria-haspopup','dialog'));
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button>0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 const a=e.target.closest(triggers+',#manga .comic-page,#manga .fr-sheet,#manga .fr-open,[data-open-fj-book]');
 if(!a)return;
 let n=0;
 if(a.matches('.comic-page,.fr-sheet')){
  const file=a.querySelector('img')?.src.split('/').pop().split('?')[0];
  n=files.findIndex(url=>url.endsWith('/'+file));
  if(n<0)return;
 }else if(a.matches('.fr-open')){
  const idx=[...manga.querySelectorAll('.fr-index button')].findIndex(b=>b.hasAttribute('aria-current'));n=[0,1,3][idx]||0;
 }
 e.preventDefault();e.stopPropagation();open(n,a);
},true);
const launch=document.createElement('button');
launch.type='button';launch.setAttribute('data-open-fj-book','');launch.setAttribute('aria-haspopup','dialog');
launch.innerHTML=svg('book')+'マンガを読む';
const tools=manga.querySelector('.comic-tools,#fj-reader');
if(tools)tools.before(launch);
if(location.hash==='#manga'){
 const enter=()=>requestAnimationFrame(()=>{if(location.hash==='#manga'&&!d.open&&launch.isConnected)open(0,launch)});
 if(document.readyState==='complete')enter();else window.addEventListener('load',enter,{once:true});
}
})();
