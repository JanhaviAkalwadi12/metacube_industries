(function(){
'use strict';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var coarse=matchMedia('(pointer: coarse)').matches||innerWidth<900;
document.querySelectorAll('.split').forEach(function(el){
  var words=el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label',el.textContent.trim());
  el.innerHTML=words.map(function(w,i){return '<span class="w" aria-hidden="true" style="--i:'+i+'">'+w+'</span> '}).join('');
});
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
}else els.forEach(function(e){e.classList.add('in')});
var par=[].slice.call(document.querySelectorAll('[data-parallax]')),gimg=[].slice.call(document.querySelectorAll('[data-par]')),bar=document.getElementById('progress'),tick=false;
function frame(){
  tick=false;var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform='scaleX('+(h>0?y/h:0)+')';
  if(reduce)return;
  if(y<innerHeight*1.2)par.forEach(function(p){p.style.transform='translate3d(0,'+(y*parseFloat(p.dataset.parallax)).toFixed(1)+'px,0)'});
  var vh=innerHeight;
  gimg.forEach(function(im){var r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;
    var k=((r.top+r.height/2)/vh-.5);im.style.transform='translate3d(0,'+(k*-8).toFixed(2)+'%,0)'});
}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});
window.addEventListener('resize',frame);frame();
var cv=document.getElementById('sparks');
if(cv&&!reduce){
  var cx=cv.getContext('2d'),W,H,P=[],dpr=Math.min(devicePixelRatio||1,2),max=coarse?28:70,run=true;
  function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  size();window.addEventListener('resize',size);
  function spawn(){var ox=W*(W>900?.66:.7),oy=H*.52,a=-Math.PI*(.15+Math.random()*.7),v=2+Math.random()*5;
    P.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,d:.012+Math.random()*.02})}
  function draw(){
    if(!run)return;
    cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
    if(P.length<max&&Math.random()<.7)spawn();
    for(var i=P.length-1;i>=0;i--){var p=P[i];p.vy+=.12;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;
      if(p.l<=0){P.splice(i,1);continue}
      cx.strokeStyle='rgba(215,230,255,'+p.l+')';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*2.5,p.y-p.vy*2.5);cx.stroke()}
    requestAnimationFrame(draw)}
  new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;draw()}run=v},{threshold:0}).observe(cv);
  draw();
}
})();
