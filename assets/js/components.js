(function () {
  const page = document.body.dataset.page || 'home';
  const activePage = page === 'project-detail' ? 'projects' : page === 'article' ? 'insights' : page;
  const navItems = [
    ['home', 'index.html', 'Home', 'الرئيسية'],
    ['about', 'about.html', 'About', 'عن أفيا'],
    ['projects', 'projects.html', 'Projects', 'المشاريع'],
    ['locations', 'locations.html', 'Locations', 'المواقع'],
    ['quality', 'quality.html', 'Quality', 'الجودة'],
    ['insights', 'insights.html', 'Insights', 'المقالات'],
    ['contact', 'contact.html', 'Contact', 'تواصل معنا']
  ];
  // const logo = `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M12 55L30 9h9L20 55h-8Z" fill="currentColor"/><path d="M29 55 46 18h7L38 55h-9Z" fill="currentColor"/><path d="M38 9h14v7H41l-3-7Z" fill="currentColor"/></svg></span><span class="brand-word">Avia<small data-en="Real Estate Development" data-ar="للتطوير العقاري">Real Estate Development</small></span>`;
  const logo = `
  <span class="brand-logo-wrap">
    <img
      src="assets/images/avia-logo.png"
      class="brand-logo brand-logo-light"
      alt="Avia Real Estate Development"
    >

    <img
      src="assets/images/avia-logo.png"
      class="brand-logo brand-logo-dark"
      alt="Avia Real Estate Development"
    >
  </span>
`;
  const navMarkup = navItems.map(([key, href, en, ar]) => `<a href="${href}" class="${activePage === key ? 'active' : ''}" data-en="${en}" data-ar="${ar}">${en}</a>`).join('');

  const header = `
    <a class="skip-link" href="#main" data-en="Skip to content" data-ar="انتقل إلى المحتوى">Skip to content</a>
    <header class="site-header" id="siteHeader">
      <div class="header-inner">
        <a href="index.html" class="brand" aria-label="Avia home">${logo}</a>
        <nav class="primary-nav" aria-label="Primary">${navMarkup}</nav>
        <div class="header-actions">
          <button class="lang-toggle" type="button" aria-label="Change language"><span class="lang-label">العربية</span></button>
          <a class="btn-luxe outline header-cta" href="book-viewing.html"><span data-en="Private Viewing" data-ar="معاينة خاصة">Private Viewing</span><span class="arrow">↗</span></a>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
      <div class="mobile-menu-inner container-luxe">
        <nav class="mobile-menu-nav">${navMarkup}<a href="book-viewing.html" data-en="Book a private viewing" data-ar="احجز معاينة خاصة">Book a private viewing</a></nav>
        <div class="mobile-menu-media">
          <img src="${window.AVIA_DATA.images.avia8}" alt="Avia residential development" onerror="this.closest('.mobile-menu-media').classList.add('img-fallback');this.remove()">
          <div class="mobile-menu-meta"><span class="kicker" data-en="Featured development" data-ar="مشروع مميز">Featured development</span><h3 class="display-lg">Avia 8</h3><p data-en="Al Yasmeen · Riyadh" data-ar="حي الياسمين · الرياض">Al Yasmeen · Riyadh</p></div>
        </div>
      </div>
    </div>`;

  const footer = `
    <footer class="site-footer noise">
      <div class="footer-wordmark">AVIA</div>
      <div class="container-luxe footer-grid">
        <div>
          <a href="index.html" class="brand">${logo}</a>
          <p class="lead text-light-muted" style="max-width:430px;margin-top:1.5rem" data-en="Residential environments in Riyadh where considered architecture, enduring quality and everyday comfort come together." data-ar="بيئات سكنية في الرياض تجمع بين العمارة المدروسة، وجودة التنفيذ، وراحة الحياة اليومية.">Residential environments in Riyadh where considered architecture, enduring quality and everyday comfort come together.</p>
          <a class="btn-luxe light" href="book-viewing.html"><span data-en="Book a private viewing" data-ar="احجز معاينة خاصة">Book a private viewing</span><span class="arrow">↗</span></a>
        </div>
        <div><div class="footer-title" data-en="Explore" data-ar="اكتشف">Explore</div><div class="footer-links">${navMarkup}</div></div>
        <div><div class="footer-title" data-en="Developments" data-ar="المشاريع">Developments</div><div class="footer-links"><a href="project-detail.html?id=avia-8">Avia 8</a><a href="project-detail.html?id=avia-7">Avia 7</a><a href="project-detail.html?id=sidra">Sidra</a><a href="projects.html" data-en="View all" data-ar="عرض الكل">View all</a></div></div>
        <div><div class="footer-title" data-en="Contact" data-ar="التواصل">Contact</div><div class="footer-links"><a href="tel:+966558202299">+966 55 820 2299</a><a href="mailto:info@avia.sa">info@avia.sa</a><span data-en="Al Yasmeen, King Abdulaziz Road, Riyadh" data-ar="حي الياسمين، طريق الملك عبدالعزيز، الرياض">Al Yasmeen, King Abdulaziz Road, Riyadh</span><a href="https://www.instagram.com/avia.sa/" target="_blank" rel="noopener">Instagram</a><a href="customer-care.html" data-en="Customer care" data-ar="خدمة العملاء">Customer care</a></div></div>
      </div>
      <div class="container-luxe footer-bottom"><span>© 2026 Avia Real Estate Development. <span data-en="Demo concept website." data-ar="موقع تجريبي مفاهيمي.">Demo concept website.</span></span><span><a href="privacy.html" data-en="Privacy" data-ar="الخصوصية">Privacy</a> · <a href="terms.html" data-en="Terms" data-ar="الشروط">Terms</a></span></div>
    </footer>`;

  const utility = `
    <div class="cursor-dot"></div><div class="cursor-ring"></div>
    <div class="page-transition"><div class="transition-mark">${logo}</div></div>
    <button class="back-to-top" aria-label="Back to top">↑</button>
    <div class="toast-luxe" role="status" aria-live="polite"></div>
    <div class="cookie-banner" id="cookieBanner"><p data-en="We use essential cookies to improve this demo experience. No personal data is submitted to a server." data-ar="نستخدم ملفات تعريف ارتباط أساسية لتحسين هذه التجربة التجريبية. لا يتم إرسال أي بيانات شخصية إلى خادم.">We use essential cookies to improve this demo experience. No personal data is submitted to a server.</p><button class="btn-luxe gold cookie-accept" type="button"><span data-en="Accept" data-ar="موافق">Accept</span></button></div>`;

  const headerMount = document.querySelector('[data-component="header"]');
  const footerMount = document.querySelector('[data-component="footer"]');
  if (headerMount) headerMount.outerHTML = header;
  if (footerMount) footerMount.outerHTML = footer;
  document.body.insertAdjacentHTML('beforeend', utility);
})();
