/* ck.js — 点数開示チェックリストの計測と印刷ボタン（実験1）。追加のみ・oc.js は触らない。
   イベント：checklist_view / checklist_open / checklist_tick / checklist_print / checklist_exit_click（パラメータは checklist_id のみ）。 */
(function(){try{
var box=document.querySelector('details.ck-box[data-ck]');if(!box)return;
var id=box.getAttribute('data-ck');
function ev(n){try{gtag('event',n,{checklist_id:id});}catch(e){}}
var doneView=0,doneOpen=0,doneTick=0;
box.addEventListener('toggle',function(){if(box.open&&!doneOpen){doneOpen=1;ev('checklist_open');}});
box.addEventListener('change',function(e){if(!doneTick&&e.target&&e.target.type==='checkbox'){doneTick=1;ev('checklist_tick');}});
box.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-ck-exit]');if(a)ev('checklist_exit_click');});
var b=box.querySelector('.ck-print-btn');
if(b)b.addEventListener('click',function(){ev('checklist_print');var h=document.documentElement;h.classList.add('ck-printing');
function off(){h.classList.remove('ck-printing');window.removeEventListener('afterprint',off);}
window.addEventListener('afterprint',off);try{window.print();}catch(e){off();}});
if('IntersectionObserver' in window){var t=null;var o=new IntersectionObserver(function(es){es.forEach(function(e){
if(doneView)return;if(e.isIntersecting&&e.intersectionRatio>=0.5){if(!t)t=setTimeout(function(){if(!doneView){doneView=1;ev('checklist_view');o.disconnect();}},1000);}else if(t){clearTimeout(t);t=null;}});},{threshold:[0,0.5]});o.observe(box.querySelector("summary")||box);}
}catch(e){}})();
