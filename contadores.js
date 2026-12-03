(function(){
  var d=document;
  if(!('IntersectionObserver' in window)) return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var leer=function(t){
    var m=t.match(/\d+(?:[.,]\d+)*/); if(!m) return null;
    var s=m[0], o={antes:t.slice(0,m.index), despues:t.slice(m.index+s.length), sep:'', dec:'', decs:0, n:0};
    if(/^\d{1,3}([.,]\d{3})+$/.test(s)){ o.sep=s.charAt(s.search(/[.,]/)); o.n=parseInt(s.replace(/[.,]/g,''),10); }
    else if(/[.,]/.test(s)){ o.dec=s.match(/[.,]/)[0]; o.decs=s.split(o.dec)[1].length; o.n=parseFloat(s.replace(o.dec,'.')); }
    else o.n=parseInt(s,10);
    return o;
  };
  var fmt=function(v,o){
    var s;
    if(o.decs) s=v.toFixed(o.decs).replace('.',o.dec);
    else{ s=String(Math.round(v)); if(o.sep) s=s.replace(/\B(?=(\d{3})+(?!\d))/g,o.sep); }
    return o.antes+s+o.despues;
  };
  var animar=function(el){
    var o=el.__contador, ms=parseInt(el.getAttribute('data-duracion'),10)||1800, t0=null;
    var paso=function(t){
      if(t0===null) t0=t;
      var p=Math.min(1,(t-t0)/ms), e=1-Math.pow(1-p,3);
      el.textContent=fmt(o.n*e,o);
      if(p<1) requestAnimationFrame(paso);
      else{ el.textContent=o.texto; el.removeAttribute('aria-label'); }
    };
    requestAnimationFrame(paso);
  };
  var io=new IntersectionObserver(function(en){
    en.forEach(function(x){ if(x.isIntersecting){ io.unobserve(x.target); animar(x.target); } });
  },{threshold:0.4});
  [].forEach.call(d.querySelectorAll('[data-contador="si"], .dato:not([data-contador])'),function(el){
    if(el.children.length) return;
    var t=el.textContent, o=leer(t);
    if(!o||!o.n) return;
    o.texto=t; el.__contador=o;
    el.setAttribute('aria-label',t.trim());
    el.textContent=fmt(0,o);
    io.observe(el);
  });
})();