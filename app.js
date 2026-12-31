(() => {
  'use strict';
  const get = (id) => document.getElementById(id);
  const header = get('siteHeader');
  const nav = get('siteNav');
  const menu = get('menuToggle');
  const languageButton = get('languageToggle');
  let language = 'en';
  try { if (localStorage.getItem('jay-language') === 'zh') language = 'zh'; } catch (_) {}

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    for (const element of document.querySelectorAll('[data-en][data-zh]')) {
      element.textContent = element.dataset[next];
    }
    if (languageButton) {
      languageButton.textContent = next === 'en' ? '中文' : 'EN';
      languageButton.setAttribute('aria-label', next === 'en' ? 'Switch to Chinese' : '切换至英文');
    }
    try { localStorage.setItem('jay-language', next); } catch (_) {}
    const openPhoto = document.querySelector('.gallery-item[aria-expanded="true"]');
    if (openPhoto && get('photoTitle')) get('photoTitle').textContent = next === 'en' ? openPhoto.dataset.titleEn : openPhoto.dataset.titleZh;
  }
  setLanguage(language);
  languageButton?.addEventListener('click', () => setLanguage(language === 'en' ? 'zh' : 'en'));

  function closeMenu() {
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }
  menu?.addEventListener('click', () => {
    const open = !nav?.classList.contains('open');
    nav?.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 720) closeMenu(); });
  function syncHeader() { header?.classList.toggle('scrolled', window.scrollY > 30); }
  syncHeader();
  window.addEventListener('scroll', syncHeader, {passive: true});


  function bilingualText(element, en, zh) {
    if (!element) return;
    element.dataset.en = en;
    element.dataset.zh = zh;
    element.textContent = language === 'en' ? en : zh;
  }
  const dialog = get('photoDialog');
  let currentPhoto = null;
  function bindPhoto(item) {
    item.setAttribute('aria-expanded', 'false');
    item.addEventListener('click', () => {
      if (!dialog) return;
      currentPhoto = item;
      item.setAttribute('aria-expanded', 'true');
      get('photoTitle').textContent = language === 'en' ? item.dataset.titleEn : item.dataset.titleZh;
      const art = get('dialogArt');
      if (item.dataset.originalSrc) {
        art.classList.add('original');
        art.style.backgroundImage = 'none';
        art.innerHTML = '';
        const large = document.createElement('img');
        large.src = item.dataset.originalSrc;
        large.alt = get('photoTitle').textContent;
        art.append(large);
        bilingualText(get('dialogCredit'),'Photography © JayMa','摄影 © JayMa');
      } else {
        art.classList.remove('original');
        art.innerHTML = '';
        art.style.backgroundImage = '';
        art.style.backgroundPosition = item.dataset.gallery + ' center';
        bilingualText(get('dialogCredit'),'Illustrative preview','示意图片');
      }
      dialog.showModal();
    });
  }
  document.querySelectorAll('.gallery-item').forEach(bindPhoto);
  get('closePhoto')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { currentPhoto?.setAttribute('aria-expanded', 'false'); currentPhoto?.focus(); currentPhoto = null; });

})();
