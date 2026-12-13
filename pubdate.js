/* J1709: 記事末尾の「公開／最終更新」を題名の直下にも出す（手本＝東洋経済・ITmedia・日経）。
   日付は末尾の <p data-page-updated> の <time> を読むだけ＝stamp_dates.py が更新すればここも追随する。JS が無ければ末尾の表示だけが残る。 */
(function(){
  var src=document.querySelector('p[data-page-updated]'), sub=document.querySelector('.top .in .sub')||document.querySelector('.top .in h1');
  if(!src||!sub||document.querySelector('.pubdate-top'))return;
  var ts=src.querySelectorAll('time'); if(!ts.length)return;
  var d=document.createElement('div'); d.className='pubdate-top';
  d.style.cssText='font-size:14px;line-height:1.6;opacity:.85;margin-top:6px';
  var lab=['公開：','更新：'];
  for(var i=0;i<ts.length&&i<2;i++){
    var s=document.createElement('span'); s.style.cssText='white-space:nowrap;margin-right:1em';
    s.appendChild(document.createTextNode(lab[i]));
    var t=document.createElement('time'); t.setAttribute('datetime',ts[i].getAttribute('datetime')||''); t.textContent=ts[i].textContent;
    s.appendChild(t); d.appendChild(s);
  }
  sub.parentNode.insertBefore(d,sub.nextSibling);
})();
