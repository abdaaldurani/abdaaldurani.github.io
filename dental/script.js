(function(){
  var toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('nav');
  toggle.addEventListener('click',function(){var o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',o)});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
  var f=document.getElementById('book-form');
  f.querySelector('[name=date]').min=new Date().toISOString().slice(0,10);
  f.addEventListener('submit',function(e){e.preventDefault();
    // Live site: fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}) with a Formspree endpoint.
    f.querySelector('.form-msg').textContent='Thanks! This is a demo form, so nothing was sent. On a live site we would confirm your appointment within one working day.';
    f.reset();
  });
})();
