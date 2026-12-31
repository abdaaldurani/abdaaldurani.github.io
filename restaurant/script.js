(function(){
  document.documentElement.classList.add('js');
  // mobile nav
  var toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('nav');
  toggle.addEventListener('click',function(){var o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
  // solid header on scroll
  var h=document.querySelector('.site-header');
  function s(){h.classList.toggle('solid',window.scrollY>40)}s();addEventListener('scroll',s,{passive:true});
  // menu tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function select(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t)});
    t.addEventListener('keydown',function(e){var n=null;
      if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
      if(n){e.preventDefault();n.focus();select(n)}});
  });
  select(tabs[0]);
  // lightbox
  var dlg=document.getElementById('lightbox'),big=dlg.querySelector('img');
  document.querySelectorAll('.grid button').forEach(function(b){b.addEventListener('click',function(){big.src=b.dataset.full;big.alt=b.dataset.alt;if(dlg.showModal)dlg.showModal()})});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  // reservation form: demo behaviour. With a real endpoint, remove this handler or keep it to submit via fetch.
  var f=document.getElementById('reserve-form');
  var d=f.querySelector('[name=date]');d.min=new Date().toISOString().slice(0,10);
  f.addEventListener('submit',function(e){e.preventDefault();
    // fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}) -> Formspree
    f.querySelector('.form-msg').textContent='Thank you! This is a demo form, so no request was sent. On a live site we would confirm by email within a few hours.';
    f.reset();
  });
})();
