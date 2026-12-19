(function(){
'use strict';
var root=document.documentElement,intro=document.getElementById('intro'),done=false;
function finishIntro(){
  if(done)return;done=true;
  try{sessionStorage.setItem('mc_intro','1')}catch(e){}
  if(intro){intro.classList.add('done');setTimeout(function(){intro.style.display='none'},900)}
  root.classList.remove('intro-on');
}
if(root.classList.contains('no-intro')||!intro){done=true;root.classList.remove('intro-on')}
else{
  var skip=document.getElementById('skipIntro');
  skip.addEventListener('click',finishIntro);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')finishIntro()});
  setTimeout(finishIntro,3800);
  skip.focus({preventScroll:true});
}
var nav=document.getElementById('nav'),burger=document.getElementById('burger'),menu=document.getElementById('menu');
function onScroll(){nav.classList.toggle('scrolled',window.scrollY>40)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
window.addEventListener('resize',function(){if(innerWidth>1280)setMenu(false)});
document.getElementById('yr').textContent=new Date().getFullYear();
var form=document.getElementById('contactForm'),st=document.getElementById('formStatus');
form.addEventListener('submit',function(e){
  e.preventDefault();st.className='form-status';
  var d=Object.fromEntries(new FormData(form).entries());
  if(!d.name.trim()||!/^\S+@\S+\.\S+$/.test(d.email)||!d.subject.trim()||!d.message.trim()){st.textContent='Please complete name, a valid email, subject and message.';st.classList.add('err');return}
  var b=form.querySelector('button');b.disabled=true;st.textContent='Sending\u2026';
  fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
  .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
  .then(function(x){st.textContent=x.j.message||(x.ok?'Thank you.':'Something went wrong.');st.classList.add(x.ok?'ok':'err');if(x.ok)form.reset()})
  .catch(function(){st.textContent='Network error. Please try again shortly.';st.classList.add('err')})
  .finally(function(){b.disabled=false});
});
})();
