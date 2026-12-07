(function(){var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var nav=$('#nav'),pr=$('#prog');function sc(){nav.classList.toggle('sc',scrollY>20);var h=document.documentElement.scrollHeight-innerHeight;pr.style.width=(h>0?scrollY/h*100:0)+'%'}addEventListener('scroll',sc,{passive:true});sc();
$('#bg').onclick=function(){$('#menu').classList.toggle('open')};$$('#menu a').forEach(function(a){a.onclick=function(){$('#menu').classList.remove('open')}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(e){io.observe(e)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,n=+el.dataset.n,s=el.dataset.s||'',t0=performance.now();(function f(t){var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p>=1?s:'');if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});$$('[data-n]').forEach(function(e){co.observe(e)});
var tabs=$$('#tabs img'),tb=$$('.tb button'),cur=0,auto;function show(i){cur=i;tabs.forEach(function(x,k){x.classList.toggle('on',k===i)});tb.forEach(function(x,k){x.classList.toggle('on',k===i)})}
tb.forEach(function(b){b.onclick=function(){clearInterval(auto);show(+b.dataset.t)}});auto=setInterval(function(){show((cur+1)%tabs.length)},4500);
var els=$$('[data-fr]');els.forEach(function(e){e._en=e.innerHTML});var L='en';
function setL(l){L=l;document.documentElement.lang=l;els.forEach(function(e){e.innerHTML=l==='fr'?e.dataset.fr:e._en});$$('#lang b').forEach(function(b){b.classList.toggle('on',b.textContent.toLowerCase()===l)});var cb=document.getElementById('cvb');if(cb){cb.href='cv/Ayoub_Hilali_CV_'+l.toUpperCase()+'.pdf'}[].slice.call(document.querySelectorAll('.cvl')).forEach(function(x){x.href='cv/Ayoub_Hilali_CV_'+l.toUpperCase()+'.pdf'});try{localStorage.setItem('l',l)}catch(x){}}
$('#lang').onclick=function(){setL(L==='en'?'fr':'en')};try{var s=localStorage.getItem('l');if(s==='fr')setL('fr')}catch(x){}
})();
(function(){var h=document.querySelector('.hero'),p=document.getElementById('hph'),bg=document.getElementById('hbg');if(!h||matchMedia('(pointer:coarse)').matches)return;h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;bg.style.setProperty('--mx',x*100+'%');bg.style.setProperty('--my',y*100+'%');p.style.transform='translateY(-50%) translate('+((x-.5)*-14)+'px,'+((y-.5)*-8)+'px)';var c=document.getElementById('cut');if(c)c.style.translate=((x-.5)*18)+'px '+((y-.5)*8)+'px'})})();
(function(){var $$=function(s){return[].slice.call(document.querySelectorAll(s))};
var ts=$$('#tabsA img'),tbs=$$('.tbA button'),c=0,a;function sh(i){c=i;ts.forEach(function(x,k){x.classList.toggle('on',k===i)});tbs.forEach(function(x,k){x.classList.toggle('on',k===i)})}
tbs.forEach(function(b){b.onclick=function(){clearInterval(a);sh(+b.dataset.t)}});a=setInterval(function(){sh((c+1)%ts.length)},5000);
if(!matchMedia('(pointer:coarse)').matches){$$('[data-tilt]').forEach(function(e){e.addEventListener('mousemove',function(ev){var r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;e.style.transform='perspective(900px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateY(-3px)'});e.addEventListener('mouseleave',function(){e.style.transform=''})});
$$('.card').forEach(function(e){e.addEventListener('mousemove',function(ev){var r=e.getBoundingClientRect();e.style.setProperty('--px',ev.clientX-r.left+'px');e.style.setProperty('--py',ev.clientY-r.top+'px')})})}})();
(function(){var $$=function(s){return[].slice.call(document.querySelectorAll(s))};
$$('[data-tabs]').forEach(function(sh){var im=$$.call?[].slice.call(sh.querySelectorAll('.tabs img')):[],bt=[].slice.call(sh.querySelectorAll('.seg button')),c=0,t;
function go(i){c=i;im.forEach(function(x,k){x.classList.toggle('on',k===i)});bt.forEach(function(x,k){x.classList.toggle('on',k===i)})}
bt.forEach(function(b,i){b.addEventListener('click',function(){clearInterval(t);go(i)})});
var vis=false;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(sh);
t=setInterval(function(){if(vis)go((c+1)%im.length)},4500)});
if(!matchMedia('(pointer:coarse)').matches){$$('.mag').forEach(function(m){m.addEventListener('mousemove',function(e){var r=m.getBoundingClientRect();m.style.transform='translate('+(e.clientX-r.left-r.width/2)*.18+'px,'+(e.clientY-r.top-r.height/2)*.28+'px)'});m.addEventListener('mouseleave',function(){m.style.transform=''})});
$$('.pc,.kc,.bt,.ti').forEach(function(e){e.addEventListener('mousemove',function(ev){var r=e.getBoundingClientRect();e.style.setProperty('--px',ev.clientX-r.left+'px');e.style.setProperty('--py',ev.clientY-r.top+'px')})})}
})();
