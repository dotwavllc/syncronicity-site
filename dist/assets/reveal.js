// Site-wide fade-in on scroll: one shared copy for every page (was inline on the homepage and studio only).
(function(){
  function run(){
    if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var sel=[
      '.sqs-html-content :is(h1,h2,h3,h4,p)','[data-animation-role="image"]','[data-animation-role="button"]',
      '.gallery-grid-item-wrapper','.gallery-masonry-item-wrapper','.gallery-caption-content','.marquee-block',
      'main section :is(h2,h3,p,figure,ol,ul,article,blockquote,.button)','[data-reveal]'
    ].join(',');
    var seen=new Set(), targets=[];
    document.querySelectorAll(sel).forEach(function(el){
      // Skip anything inside an element already being faded, and the header.
      for(var p=el.parentElement;p;p=p.parentElement){ if(seen.has(p)) return; }
      if(el.closest('header,nav,.header')) return;
      seen.add(el); targets.push(el);
    });
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('site-reveal-pending');io.unobserve(e.target);}});},{threshold:0.05});
    targets.forEach(function(el){el.classList.add('site-reveal-target','site-reveal-pending');io.observe(el);});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
