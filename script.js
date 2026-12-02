(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });

  const waNumber = '923184090694';
  document.querySelectorAll('[data-whatsapp]').forEach(link => {
    // Keep an authored `text` query parameter (project-specific message) while
    // normalizing the destination to the company WhatsApp number.
    const target = new URL(link.href, window.location.href);
    target.pathname = `/${waNumber}`;
    link.href = target.href;
    if (!link.target) link.target = '_blank';
    link.rel = 'noopener';
  });

  const enquiryForm = document.querySelector('[data-enquiry-form]');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;
      const data = new FormData(enquiryForm);
      const fields = [
        ['Name', 'name'], ['Phone', 'phone'], ['WhatsApp', 'whatsapp'],
        ['Preferred project', 'project'], ['Plot size', 'plotSize'], ['Budget', 'budget'],
        ['Payment preference', 'payment'], ['Buying purpose', 'purpose'],
        ['Preferred contact time', 'contactTime'], ['Additional notes', 'notes']
      ];
      const message = ['MYMULK buyer enquiry', ...fields
        .filter(([, key]) => String(data.get(key) || '').trim())
        .map(([label, key]) => `${label}: ${String(data.get(key)).trim()}`)].join('\n');
      const status = enquiryForm.querySelector('.form-status');
      if (status) {
        status.textContent = 'Your enquiry is ready to send in WhatsApp. Review the message there and press Send. No form data is stored on this website.';
        status.classList.add('is-visible');
      }
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }

  const filterForm = document.querySelector('[data-listing-filters]');
  if (filterForm) {
    const cards = [...document.querySelectorAll('[data-property-card]')];
    const applyFilters = () => {
      const type = filterForm.elements.type.value;
      const project = filterForm.elements.project.value;
      let visible = 0;
      cards.forEach(card => {
        const matches = (!type || card.dataset.type === type) && (!project || card.dataset.project === project);
        card.hidden = !matches;
        if (matches) visible++;
      });
      const empty = document.querySelector('[data-empty-state]');
      if (empty) empty.hidden = visible !== 0;
    };
    filterForm.addEventListener('change', applyFilters);
    const params = new URLSearchParams(location.search);
    if (params.has('type')) filterForm.elements.type.value = params.get('type');
    if (params.has('project')) filterForm.elements.project.value = params.get('project');
    applyFilters();
  }
})();
