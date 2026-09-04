(() => {
  const services = [
    ['Web Tasarım', '/web-tasarim/'],
    ['Özel Yazılım', '/ozel-yazilim/'],
    ['Web Uygulama', '/web-uygulama/'],
    ['Mobil Uygulama', '/mobil-uygulama/'],
    ['E-Ticaret', '/e-ticaret/'],
    ['SEO', '/seo/'],
    ['Online Randevu Sistemi', '/randevu-sistemi/'],
    ['Online Eğitim Platformu / LMS', '/egitim-platformu/'],
    ['CRM, ERP ve Otomasyon', '/crm-erp-otomasyon/']
  ];

  const addServiceLinks = () => {
    const footer = document.querySelector('#root footer');
    const container = footer?.firstElementChild;
    if (!container || container.querySelector('.footer-services')) return;

    const group = document.createElement('nav');
    group.className = 'footer-services';
    group.setAttribute('aria-label', 'Hizmetlerimiz');

    const title = document.createElement('strong');
    title.textContent = 'Hizmetlerimiz';

    const links = document.createElement('div');
    services.forEach(([label, href]) => {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      links.appendChild(link);
    });

    group.append(title, links);
    container.insertBefore(group, container.lastElementChild);
  };

  const observer = new MutationObserver(addServiceLinks);
  observer.observe(document.querySelector('#root'), { childList: true, subtree: true });
  addServiceLinks();
})();
