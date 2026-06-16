(function () {
  'use strict';
  const html = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  function applyLanguage(lang) {
    const isAr = lang === 'ar';
    html.lang = isAr ? 'ar' : 'en';
    html.dir = isAr ? 'rtl' : 'ltr';
    localStorage.setItem('aviaLang', lang);
    $$('[data-en][data-ar]').forEach(el => {
      const value = isAr ? el.dataset.ar : el.dataset.en;
      if (el.dataset.allowHtml === 'true') el.innerHTML = value;
      else el.textContent = value;
    });
    $$('[data-placeholder-en]').forEach(el => el.placeholder = isAr ? el.dataset.placeholderAr : el.dataset.placeholderEn);
    $$('.lang-label').forEach(el => el.textContent = isAr ? 'English' : 'العربية');
    window.dispatchEvent(new CustomEvent('avia:language', { detail: { lang } }));
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 150);
  }

  function initLanguage() {
    applyLanguage(localStorage.getItem('aviaLang') || 'en');
    $$('.lang-toggle').forEach(btn => btn.addEventListener('click', () => applyLanguage(html.lang === 'ar' ? 'en' : 'ar')));
  }

  function initHeader() {
    const header = $('#siteHeader');
    const toggle = $('.menu-toggle');
    const menu = $('#mobileMenu');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
      $('.back-to-top')?.classList.toggle('show', window.scrollY > 700);
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive:true });
    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const open = !menu.classList.contains('open');
        menu.classList.toggle('open', open); toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-hidden', String(!open)); body.classList.toggle('menu-open', open);
      });
      $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); toggle.classList.remove('active'); body.classList.remove('menu-open'); }));
    }
    $('.back-to-top')?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  }

  function initImages() {
    $$('img').forEach(img => {
      img.addEventListener('error', () => {
        const parent = img.parentElement;
        if (parent) parent.classList.add('img-fallback');
        img.style.display = 'none';
      }, { once:true });
    });
  }

  function initCookie() {
    const banner = $('#cookieBanner');
    if (!banner || localStorage.getItem('aviaCookies') === 'accepted') return;
    setTimeout(() => banner.classList.add('show'), 1800);
    $('.cookie-accept', banner)?.addEventListener('click', () => { localStorage.setItem('aviaCookies','accepted'); banner.classList.remove('show'); });
  }

  function showToast(message) {
    const toast = $('.toast-luxe'); if (!toast) return;
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(window.__aviaToast); window.__aviaToast = setTimeout(() => toast.classList.remove('show'), 3400);
  }
  window.AviaToast = showToast;

  function initCursor() {
    if (reducedMotion || !window.matchMedia('(pointer:fine)').matches) return;
    const dot = $('.cursor-dot'), ring = $('.cursor-ring'); if (!dot || !ring) return;
    let x=0,y=0,rx=0,ry=0;
    window.addEventListener('mousemove', e => { x=e.clientX; y=e.clientY; dot.style.opacity=ring.style.opacity='1'; dot.style.transform=`translate(${x}px,${y}px)`; });
    function loop(){ rx += (x-rx)*.16; ry += (y-ry)*.16; ring.style.transform=`translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); } loop();
    $$('a,button,.project-card,.hotspot,.map-pin,.choice-card').forEach(el => { el.addEventListener('mouseenter',()=>ring.classList.add('active')); el.addEventListener('mouseleave',()=>ring.classList.remove('active')); });
  }

  function initPageTransitions() {
    if (reducedMotion || !window.gsap) return;
    const overlay = $('.page-transition');
    $$('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || link.target === '_blank') return;
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        gsap.set(overlay,{yPercent:-100});
        gsap.to(overlay,{yPercent:0,duration:.55,ease:'power3.inOut',onComplete:()=>location.href=href});
      });
    });
  }

  function initPreloader() {
    const loader = $('.preloader'); if (!loader) return;
    if (!window.gsap || reducedMotion) { loader.remove(); return; }
    gsap.to('.preloader-line span',{xPercent:100,duration:1.2,ease:'power2.inOut'});
    gsap.to(loader,{yPercent:-100,duration:.9,delay:1.05,ease:'power4.inOut',onComplete:()=>loader.remove()});
  }

  function initGsap() {
    if (!window.gsap || reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = new Lenis({ duration:1.05, smoothWheel:true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t*1000));
      gsap.ticker.lagSmoothing(0);
    }
    gsap.from('.hero-title > *,.hero-title',{yPercent:20,opacity:0,duration:1.1,stagger:.1,ease:'power3.out',delay:1.25});
    gsap.from('.hero-copy,.hero-actions,.hero-meta',{y:35,opacity:0,duration:.9,stagger:.12,ease:'power2.out',delay:1.45});
    $$('.reveal').forEach(el => gsap.from(el,{y:60,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%'}}));
    $$('.reveal-left').forEach(el => gsap.from(el,{x:-70,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%'}}));
    $$('.reveal-right').forEach(el => gsap.from(el,{x:70,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%'}}));
    $$('.parallax-img').forEach(img => gsap.to(img,{yPercent:12,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
    $$('.counter').forEach(el => {
      const end = Number(el.dataset.count || 0); const obj={v:0};
      gsap.to(obj,{v:end,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 85%',once:true},onUpdate:()=>el.textContent=Math.round(obj.v).toLocaleString()});
    });
    const track = $('.material-track');
    if (track && window.innerWidth > 767) {
      const distance = Math.max(0, track.scrollWidth - window.innerWidth + 80);
      gsap.to(track,{x: html.dir==='rtl'?distance:-distance,ease:'none',scrollTrigger:{trigger:'.material-section',start:'top top',end:`+=${distance+600}`,scrub:1,pin:true,invalidateOnRefresh:true}});
    }
    const film = $('.film-frame'); if (film) gsap.to(film,{width:'100vw',scrollTrigger:{trigger:film,start:'top 80%',end:'center center',scrub:1}});
    const manifesto = $('.manifesto-image'); if (manifesto) gsap.fromTo(manifesto,{clipPath:'inset(15% 18% 15% 18%)'},{clipPath:'inset(0% 0% 0% 0%)',scrollTrigger:{trigger:manifesto,start:'top 90%',end:'center 45%',scrub:1}});
    $$('.metric').forEach((m,i)=>gsap.from(m,{scaleY:0,transformOrigin:'bottom',duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:'.metrics-shell',start:'top 80%',once:true}}));
  }

  /*
   * Featured project stage
   * ----------------------
   * This section intentionally does not depend on ScrollTrigger. The previous
   * implementation used the complete section progress and could jump directly
   * from scene 01 to scene 04. It also stopped working whenever GSAP failed to
   * load. The native controller below gives every project one full viewport of
   * scroll distance while CSS keeps the visual frame sticky.
   */
  function initProjectScrolly() {
    const stage = $('.projects-stage');
    if (!stage) return;

    const scenes = $$('.project-scene', stage);
    const bar = $('.project-progress span', stage);
    const current = $('.project-current', stage);
    const total = $('.project-index > span:last-child', stage);

    if (!scenes.length) return;

    let activeIndex = -1;
    let stageTop = 0;
    let viewportHeight = Math.max(window.innerHeight, 1);
    let segmentHeight = viewportHeight;
    let frameRequested = false;
    let resizeTimer = 0;

    const pad = value => String(value).padStart(2, '0');

    if (total) total.textContent = pad(scenes.length);

    function activate(index) {
      const next = Math.max(0, Math.min(scenes.length - 1, index));
      if (next === activeIndex) return;

      scenes.forEach((scene, sceneIndex) => {
        const isActive = sceneIndex === next;
        scene.classList.toggle('active', isActive);
        scene.setAttribute('aria-hidden', String(!isActive));
      });

      activeIndex = next;

      if (current) current.textContent = pad(next + 1);
      if (bar) bar.style.width = `${((next + 1) / scenes.length) * 100}%`;
    }

    function measure() {
      viewportHeight = Math.max(
        window.innerHeight || 0,
        document.documentElement.clientHeight || 0,
        1
      );

      /*
       * Sticky travel is stage height minus one viewport. With n + 1
       * viewports, the available travel is exactly n viewports, so every one
       * of the n scenes receives a complete viewport before the next scene.
       */
      stage.style.height = `${viewportHeight * (scenes.length + 1)}px`;
      stage.style.minHeight = '0px';
      stageTop = stage.getBoundingClientRect().top + window.scrollY;
      segmentHeight = viewportHeight;
    }

    function update() {
      frameRequested = false;

      const distanceInsideStage = window.scrollY - stageTop;
      const index = Math.floor(distanceInsideStage / segmentHeight);
      activate(index);
    }

    function requestUpdate() {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(update);
    }

    function remeasure() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        update();
      }, 120);
    }

    measure();
    activate(0);
    update();

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', remeasure, { passive: true });
    window.addEventListener('orientationchange', remeasure, { passive: true });
    window.addEventListener('load', () => { measure(); update(); }, { once: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { measure(); update(); }).catch(() => {});
    }
  }

  function initHotspots() {
    $$('.hotspot').forEach(btn => btn.addEventListener('click', () => {
      const id=btn.dataset.hotspot;
      $$('.hotspot').forEach(x=>x.classList.toggle('active',x===btn));
      $$('.hotspot-item').forEach(x=>x.classList.toggle('active',x.dataset.hotspot===id));
    }));
  }

  function initMap() {
    $$('.map-pin').forEach(pin=>pin.addEventListener('click',()=>{
      const id=pin.dataset.location;
      $$('.map-pin').forEach(x=>x.classList.toggle('active',x===pin));
      $$('.map-panel').forEach(x=>x.classList.toggle('active',x.dataset.location===id));
    }));
  }

  function initProgressSwitcher() {
    $$('.progress-switcher button').forEach(btn=>btn.addEventListener('click',()=>{
      $$('.progress-switcher button').forEach(x=>x.classList.toggle('active',x===btn));
      const pct=Number(btn.dataset.progress||0); const ring=$('.progress-ring');
      if(ring){ ring.style.setProperty('--progress',`${pct*3.6}deg`); $('strong',ring).textContent=`${pct}%`; }
      $$('.building-progress .floor').forEach((f,i)=>f.classList.toggle('filled',i<Math.round(pct/12.5)));
      const name=$('.progress-project-name'); if(name) name.textContent=html.lang==='ar'?btn.dataset.nameAr:btn.dataset.nameEn;
      const milestone=$('.progress-milestone'); if(milestone) milestone.textContent=html.lang==='ar'?btn.dataset.milestoneAr:btn.dataset.milestoneEn;
    }));
  }

  function initAccordions() {
    $$('.faq-button,.spec-trigger').forEach(btn=>btn.addEventListener('click',()=>btn.parentElement.classList.toggle('open')));
  }

  function initTabs() {
    $$('.care-tab').forEach(btn=>btn.addEventListener('click',()=>{
      const id=btn.dataset.tab;
      $$('.care-tab').forEach(x=>x.classList.toggle('active',x===btn));
      $$('.care-panel').forEach(x=>x.classList.toggle('active',x.dataset.panel===id));
    }));
  }

  function initFilm() {
    $('.film-play')?.addEventListener('click',()=>showToast(html.lang==='ar'?'الفيلم التجريبي جاهز للربط بملف الفيديو النهائي.':'Demo film control is ready to connect to the final project video.'));
  }

  function initReadingProgress() {
    const bar=$('.reading-progress'); if(!bar) return;
    window.addEventListener('scroll',()=>{
      const max=document.documentElement.scrollHeight-innerHeight;
      bar.style.width=`${max>0?(scrollY/max)*100:0}%`;
    },{passive:true});
  }

  document.addEventListener('DOMContentLoaded',()=>{
    initLanguage(); initHeader(); initImages(); initCookie(); initCursor(); initPageTransitions(); initPreloader(); initProjectScrolly(); initHotspots(); initMap(); initProgressSwitcher(); initAccordions(); initTabs(); initFilm(); initReadingProgress();
    requestAnimationFrame(initGsap);
  });
})();
