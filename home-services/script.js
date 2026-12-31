(function(){
  [['quick-form'],['full-form']].forEach(function(a){
    var f=document.getElementById(a[0]);if(!f)return;
    f.addEventListener('submit',function(e){e.preventDefault();
      // Live site: fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}) with a Formspree endpoint.
      f.querySelector('.form-msg').textContent='Thanks! This is a demo form, so nothing was sent. On a live site a dispatcher would text you back within 15 minutes.';
      f.reset();
    });
  });
})();
