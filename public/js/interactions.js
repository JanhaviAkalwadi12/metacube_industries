(function(){
'use strict';
var fine=matchMedia('(hover: hover) and (pointer: fine)').matches,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(fine&&!reduce){
  document.querySelectorAll('.tilt').forEach(function(el){
    el.addEventListener('mousemove',function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.transform='perspective(900px) rotateX('+((.5-y)*12).toFixed(2)+'deg) rotateY('+((x-.5)*14).toFixed(2)+'deg) translateZ(8px)';
      el.style.setProperty('--mx',(x*100)+'%');el.style.setProperty('--my',(y*100)+'%');
    });
    el.addEventListener('mouseleave',function(){el.style.transform=''});
  });
  document.querySelectorAll('.magnetic').forEach(function(b){
    var s=b.querySelector('span');
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
      b.style.transform='translate('+(dx*.18).toFixed(1)+'px,'+(dy*.25).toFixed(1)+'px)';if(s)s.style.transform='translate('+(dx*.08).toFixed(1)+'px,'+(dy*.1).toFixed(1)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform='';if(s)s.style.transform=''});
  });
}
var tabs=[].slice.call(document.querySelectorAll('.q-tab')),panels=[].slice.call(document.querySelectorAll('.q-panel')),cur=0,timer,auto=!reduce;
function show(i,user){
  cur=i;tabs.forEach(function(t,k){var a=k===i;t.classList.toggle('active',a);t.setAttribute('aria-selected',a);t.tabIndex=a?0:-1;
    var bar=t.querySelector('.q-bar');bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''});
  panels.forEach(function(p,k){var a=k===i;p.classList.toggle('active',a);p.hidden=!a});
  if(user)auto=false;clearTimeout(timer);if(auto)timer=setTimeout(function(){show((cur+1)%tabs.length)},6000);
}
tabs.forEach(function(t,i){
  t.addEventListener('click',function(){show(i,true)});
  t.addEventListener('keydown',function(e){var n=null;
    if(e.key==='ArrowDown'||e.key==='ArrowRight')n=(i+1)%tabs.length;if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
    if(n!==null){e.preventDefault();show(n,true);tabs[n].focus()}});
});
if(tabs.length){show(0);var qs=document.getElementById('quality');
  if(!reduce)new IntersectionObserver(function(e){if(!e[0].isIntersecting){clearTimeout(timer)}else if(auto){show(cur)}},{threshold:.1}).observe(qs)}
var links=[].slice.call(document.querySelectorAll('[data-nav]')),map={};
links.forEach(function(l){map[l.dataset.nav]=l});map.experience=map.capabilities;
var secs=['home','about','capabilities','experience','process','quality','vision','values','gallery','contact'].map(function(i){return document.getElementById(i)}).filter(Boolean);
var io2=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.remove('active');l.removeAttribute('aria-current')});var l=map[e.target.id];if(l){l.classList.add('active');l.setAttribute('aria-current','true')}}})},{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(function(s){io2.observe(s)});
})();
