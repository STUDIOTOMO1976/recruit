/* Shared corporate menu. Keep local anchors in the existing recruitment routing. */
(()=>{
  const head=document.querySelector('.fn-head');
  if(!head)return;
  const toggle=head.querySelector('.fn-toggle');
  const mobile=window.matchMedia('(max-width:991px)');
  const triggers=[...head.querySelectorAll('.fn-trigger')];
  const active=()=>triggers.find(b=>b.getAttribute('aria-expanded')==='true');
  function expand(next){
    for(const b of triggers){
      b.setAttribute('aria-expanded',String(b===next));
      b.nextElementSibling.hidden=b!==next;
    }
  }
  function drawer(show){
    expand(null);
    toggle.setAttribute('aria-expanded',String(show));
    toggle.setAttribute('aria-label',show?'メニューを閉じる':'メニューを開く');
    if(show)head.querySelector('.fn-nav').scrollTop=0;
  }
  toggle.addEventListener('click',()=>drawer(toggle.getAttribute('aria-expanded')!=='true'));
  triggers.forEach(b=>{
    b.addEventListener('click',()=>expand(b===active()?null:b));
    b.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){e.preventDefault();expand(b);b.nextElementSibling.querySelector('a').focus()}
    });
  });
  document.addEventListener('click',e=>{if(!head.contains(e.target)||e.target.closest('a'))drawer(false)});
  document.addEventListener('focusin',e=>{
    if(!head.contains(e.target))drawer(false);
    else if(active()&&!active().parentElement.contains(e.target))expand(null);
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    const b=active();
    if(b){expand(null);b.focus()}
    else if(toggle.getAttribute('aria-expanded')==='true'){drawer(false);toggle.focus()}
  });
  mobile.addEventListener('change',()=>drawer(false));
  window.addEventListener('pageshow',()=>drawer(false));
})();
