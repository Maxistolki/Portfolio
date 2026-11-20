(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menú móvil */
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function(){
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', function(e){
    if(e.target.tagName === 'A'){ menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  });

  /* Nav con fondo al hacer scroll + parallax del video */
  var nav = document.getElementById('nav'), heroBg = document.getElementById('heroBg'), ticking = false;
  function onScroll(){
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    if(!reduce && y < window.innerHeight){ heroBg.style.transform = 'translateY(' + (y * 0.25) + 'px)'; }
    ticking = false;
  }
  window.addEventListener('scroll', function(){ if(!ticking){ requestAnimationFrame(onScroll); ticking = true; } }, {passive:true});
  onScroll();

  /* Animaciones de entrada al desplazar */
  var items = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in-view'); io.unobserve(en.target); }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -6% 0px'});
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add('in-view'); });
  }

  /* Link activo en el menú según la sección visible */
  var links = document.querySelectorAll('#menu a');
  var map = {};
  links.forEach(function(a){ map[a.getAttribute('href').slice(1)] = a; });
  var secs = ['inicio','proyectos','personal','contacto'].map(function(id){ return document.getElementById(id); });
  if('IntersectionObserver' in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          links.forEach(function(a){ a.classList.remove('active'); });
          if(map[en.target.id]) map[en.target.id].classList.add('active');
        }
      });
    }, {rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){ if(s) spy.observe(s); });
  }

  /* Si el navegador bloquea el autoplay, reintenta al primer toque */
  var v = document.querySelector('.hero-bg video');
  if(v){ var p = v.play(); if(p && p.catch){ p.catch(function(){ document.addEventListener('touchstart', function(){ v.play(); }, {once:true}); }); } }
})();