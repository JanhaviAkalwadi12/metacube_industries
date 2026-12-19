(function(){
'use strict';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var raf=false;
/* back to top + progress ring + enquiry visibility */
var top=$('#toTop'),ring=$('#ringFill'),enq=$('#enquire'),contact=$('#contact'),C=131.9;
function upd(){raf=false;var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,y/h):0;
  top.classList.toggle('show',y>600);ring.style.strokeDashoffset=(C*(1-p)).toFixed(1);steps()}
function onS(){if(!raf){raf=true;requestAnimationFrame(upd)}}
window.addEventListener('scroll',onS,{passive:true});window.addEventListener('resize',onS);
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
if(contact&&enq&&'IntersectionObserver' in window)new IntersectionObserver(function(e){enq.classList.toggle('hide',e[0].isIntersecting)},{threshold:.2}).observe(contact);
/* animated counters */
function fmt(n){return String(Math.round(n))}
function count(el){var to=+el.dataset.to;if(reduce){el.textContent=fmt(to);return}
  var t0=null,d=1600;function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=fmt(to*e);if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var cs=$$('.count');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){count(e.target);io.unobserve(e.target)}})},{threshold:.6});cs.forEach(function(c){io.observe(c)})}
else cs.forEach(function(c){c.textContent=c.dataset.to});
/* process rail */
var stepsEl=$('#steps'),stepItems=$$('.step');
function steps(){if(!stepsEl)return;var r=stepsEl.getBoundingClientRect(),vh=innerHeight,line=vh*.6;
  var p=Math.max(0,Math.min(1,(line-r.top)/r.height));stepsEl.style.setProperty('--p',p.toFixed(3));
  stepItems.forEach(function(s){var d=$('.step-dot',s).getBoundingClientRect();s.classList.toggle('on',d.top+d.height/2<line)})}
/* gallery filters */
var items=$$('.gi'),chips=$$('.chip');
chips.forEach(function(c){c.addEventListener('click',function(){
  chips.forEach(function(x){var a=x===c;x.classList.toggle('active',a);x.setAttribute('aria-pressed',a)});
  var f=c.dataset.f;items.forEach(function(it){var show=f==='all'||it.dataset.cat===f;it.classList.toggle('hide',!show);it.classList.remove('pop');
    if(show){void it.offsetWidth;it.classList.add('pop');it.classList.add('in')}})})});
/* lightbox */
var lb=$('#lightbox'),lbImg=$('#lbImg'),lbCap=$('#lbCap'),cur=0,list=[],last=null;
function vis(){return items.filter(function(i){return!i.classList.contains('hide')})}
function show(i){list=vis();if(!list.length)return;cur=(i+list.length)%list.length;var it=list[cur],th=$('img',it);
  lbImg.onerror=function(){lbImg.onerror=null;lbImg.src=th.currentSrc||th.src};
  lbImg.src=it.dataset.full;lbImg.alt=it.dataset.cap;lbCap.textContent=it.dataset.cap+'  ('+(cur+1)+' / '+list.length+')';
  var n=new Image();n.src=list[(cur+1)%list.length].dataset.full}
function open(it){last=it;list=vis();lb.hidden=false;document.body.style.overflow='hidden';show(list.indexOf(it));$('.lb-close',lb).focus()}
function close(){lb.hidden=true;document.body.style.overflow='';lbImg.removeAttribute('src');if(last)last.focus()}
items.forEach(function(it){it.addEventListener('click',function(){open(it)});
  it.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(it)}})});
$('.lb-close',lb).addEventListener('click',close);$('.prev',lb).addEventListener('click',function(){show(cur-1)});$('.next',lb).addEventListener('click',function(){show(cur+1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;
  if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
  else if(e.key==='Tab'){var f=$$('button',lb);var a=document.activeElement,i=f.indexOf(a);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))},{passive:true});
upd();
})();
