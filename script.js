(function(){
'use strict';
var WA='https://wa.me/918755032355?text=';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function openWA(t){window.open(WA+encodeURIComponent(t),'_blank','noopener')}
var hdr=$('.hdr'),b=$('.burger'),m=$('#menu');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});$$('a',m).forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open');b.setAttribute('aria-expanded','false')})})}
window.addEventListener('scroll',function(){if(hdr)hdr.classList.toggle('stuck',window.scrollY>10)},{passive:true});
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
var t=$('#top');if(t)t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)})}else{rv.forEach(function(e){e.classList.add('in')})}
$$('[data-service]').forEach(function(x){x.addEventListener('click',function(){openWA('Hello Eden Dental Clinic, I would like to book a consultation for '+x.getAttribute('data-service')+'.')})});
$$('.faq button').forEach(function(q){q.addEventListener('click',function(){var a=q.nextElementSibling,o=q.getAttribute('aria-expanded')==='true';q.setAttribute('aria-expanded',!o);a.hidden=o})});
var fb=$$('.filters button'),gi=$$('.gi');
fb.forEach(function(f){f.addEventListener('click',function(){fb.forEach(function(x){x.classList.remove('on')});f.classList.add('on');var c=f.getAttribute('data-f');gi.forEach(function(g){var s=c==='all'||g.getAttribute('data-cat')===c;if(s){g.hidden=false;requestAnimationFrame(function(){g.classList.remove('hide')})}else{g.classList.add('hide');setTimeout(function(){if(g.classList.contains('hide'))g.hidden=true},350)}})})});
var lb=$('.lb');
if(lb){var idx=0,box=$('.lbc',lb),vis=function(){return gi.filter(function(g){return!g.hidden})};
var show=function(i){var v=vis();if(!v.length)return;idx=(i+v.length)%v.length;box.innerHTML=$('.ph',v[idx]).outerHTML};
var open=function(g){lb.hidden=false;document.body.style.overflow='hidden';show(vis().indexOf(g));$('.x',lb).focus()};
var close=function(){lb.hidden=true;document.body.style.overflow=''};
gi.forEach(function(g){g.addEventListener('click',function(){open(g)})});
$('.x',lb).addEventListener('click',close);$('.pv',lb).addEventListener('click',function(){show(idx-1)});$('.nx',lb).addEventListener('click',function(){show(idx+1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)})}
var f=$('#enq');
if(f){var d=$('#dt');if(d)d.min=new Date().toISOString().split('T')[0];
var err=function(id,msg){var el=$('[data-for="'+id+'"]');if(el)el.textContent=msg;$('#'+id).classList.toggle('bad',!!msg);return!msg};
f.addEventListener('submit',function(e){e.preventDefault();var n=$('#nm').value.trim(),p=$('#ph').value.replace(/[\s\-()]/g,''),s=$('#sv').value;
var ok=[err('nm',n.length<2?'Enter your full name.':''),err('ph',/^(\+?91)?[6-9]\d{9}$/.test(p)?'':'Enter a valid 10-digit Indian mobile number.'),err('sv',s?'':'Select a service.')].every(Boolean);
if(!ok)return;
var msg='Hello Eden Dental Clinic, I would like to request an appointment.\n\nName: '+n+'\nPhone: '+$('#ph').value.trim()+'\nService: '+s+'\nPreferred date: '+($('#dt').value||'Not specified')+'\nPreferred time: '+($('#tm').value||'Not specified')+'\nMessage: '+($('#ms').value.trim()||'None');
openWA(msg)})}
})();
