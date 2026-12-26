/* Shared responsive menu. Desktop navigation and the no-JavaScript fallback remain intact. */
(() => {
  'use strict';
  const header = document.querySelector('.header-inner');
  if (!header) return;
  const nav = header.querySelector('nav');
  const visit = header.querySelector('.header-visit');
  if (!nav || !visit) return;
  const mobile = window.matchMedia('(max-width: 900px)');
  const english = document.documentElement.lang === 'en';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mobile-menu-toggle';
  nav.id = nav.id || 'huvudmeny';
  button.setAttribute('aria-controls', nav.id);
  const icon = document.createElement('span');
  icon.className = 'mobile-menu-icon';
  icon.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  button.append(icon, label);
  const setOpen = (open, restoreFocus = false) => {
    header.classList.toggle('menu-open', open && mobile.matches);
    const expanded = open && mobile.matches;
    button.setAttribute('aria-expanded', String(expanded));
    label.textContent = english ? (expanded ? 'Close' : 'Menu') : (expanded ? 'Stäng' : 'Meny');
    if (restoreFocus) button.focus();
  };
  const syncLayout = () => {
    const focusWasInNavigation = nav.contains(document.activeElement);
    const focusWasOnButton = document.activeElement === button;
    setOpen(false);
    if (mobile.matches) {
      // DOM and visual reading order agree: logo, Hitta hit, Meny, links.
      header.append(visit, button, nav);
      if (focusWasInNavigation) button.focus();
    } else {
      header.append(button, nav, visit);
      if (focusWasOnButton) nav.querySelector('a')?.focus();
    }
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a') && mobile.matches) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      setOpen(false, true);
    }
  });
  document.addEventListener('click', event => {
    if (button.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) setOpen(false);
  });
  header.classList.add('menu-ready');
  syncLayout();
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', syncLayout);
  else if (typeof mobile.addListener === 'function') mobile.addListener(syncLayout);
})();
