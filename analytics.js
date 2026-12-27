/* Copain: consent-first GA4, no analytics requests on preview hosts. */
(() => {
  'use strict';
  const ID = 'G-NYBT79DPGL';
  // Enable only after the GA4 privacy settings have been confirmed.
  const PRODUCTION_ANALYTICS_ENABLED = true;
  const KEY = 'copain-statistics-consent-v1';
  const ORDER_KEY = 'copain-order-sent-v1';
  const TTL = 180 * 24 * 60 * 60 * 1000;
  const live = location.protocol === 'https:' &&
    ['copainbageri.se', 'www.copainbageri.se'].includes(location.hostname);
  const en = document.documentElement.lang === 'en';
  const notice = document.getElementById('statistics-paused');
  const policySection = document.getElementById('statistics-active');
  if (live && !PRODUCTION_ANALYTICS_ENABLED) {
    // No tag, no statistics consent banner and no analytics data on production until enabled.
    window['ga-disable-' + ID] = true;
    if (notice) notice.hidden = false;
    if (policySection) policySection.hidden = true;
    return;
  }
  if (notice) notice.hidden = true;
  const copy = en ? {
    heading: 'Cookies for statistics', description: 'With your permission, we use Google Analytics to understand how our website is used. You can change your choice at any time under Cookie settings.',
    policy: 'Privacy policy', settings: 'Cookie settings', allow: 'Allow statistics', deny: 'Decline', saved: 'Your choice is saved.'
  } : {
    heading: 'Kakor för statistik', description: 'Om du godkänner det använder vi Google Analytics för att förstå hur vår hemsida används. Du kan ändra ditt val när som helst under Kakinställningar.',
    policy: 'Integritetspolicy', settings: 'Kakinställningar', allow: 'Tillåt statistik', deny: 'Avstå', saved: 'Ditt val har sparats.'
  };
  const readChoice = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY));
      if (value && ['allow', 'deny'].includes(value.choice) && Date.now() - value.at < TTL) return value.choice;
    } catch (_) {}
    return null;
  };
  let choice = readChoice(), initialized = false, tracking = false;
  const disabled = 'ga-disable-' + ID;
  window[disabled] = true;
  const clearCookies = () => {
    if (!live) return;
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name !== '_ga' && name !== '_ga_NYBT79DPGL') continue;
      for (const domain of ['', '; Domain=copainbageri.se', '; Domain=' + location.hostname]) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain;
      }
    }
  };
  const clearOrder = () => { try { sessionStorage.removeItem(ORDER_KEY); } catch (_) {} };
  const send = (name, args = {}) => {
    if (live && tracking && choice === 'allow' && !window[disabled]) window.gtag('event', name, args);
  };
  const isThanks = /\/(?:tack|en\/thank-you)(?:\.html)?\/?$/.test(location.pathname);
  let returnedFromOrder = false;
  if (isThanks) {
    try {
      const pending = Number(sessionStorage.getItem(ORDER_KEY));
      returnedFromOrder = pending > 0 && Date.now() - pending < 10 * 60 * 1000;
    } catch (_) {}
    clearOrder();
  }
  const startTracking = () => {
    if (!live || choice !== 'allow' || tracking) return;
    window[disabled] = false;
    tracking = true;
    if (!initialized) {
      initialized = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
      });
      window.gtag('js', new Date());
      const referrer = (() => {
        try {
          const ref = new URL(document.referrer);
          return ref.origin === location.origin ? ref.origin + ref.pathname : ref.origin;
        } catch (_) { return ''; }
      })();
      window.gtag('config', ID, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_domain: 'copainbageri.se', cookie_expires: 15552000, cookie_update: false,
        page_location: location.origin + location.pathname, page_referrer: referrer
      });
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
      document.head.append(tag);
      send('page_view');
      if (returnedFromOrder) { send('generate_lead', { method: 'preorder' }); returnedFromOrder = false; }
    }
  };
  const stopTracking = () => {
    tracking = false;
    window[disabled] = true;
    clearCookies();
    clearOrder();
    returnedFromOrder = false;
  };
  const element = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const banner = element('section', 'cookie-banner');
  banner.setAttribute('aria-labelledby', 'cookie-heading');
  banner.hidden = !!choice;
  const heading = element('h2', '', copy.heading);
  heading.id = 'cookie-heading';
  const description = element('p', '', copy.description + ' ');
  const policy = element('a', '', copy.policy);
  policy.href = en ? 'privacy.html' : 'integritetspolicy.html';
  description.append(policy);
  const controls = element('div', 'cookie-actions');
  const deny = element('button', 'cookie-choice', copy.deny);
  const allow = element('button', 'cookie-choice', copy.allow);
  deny.type = allow.type = 'button';
  controls.append(deny, allow);
  banner.append(heading, description, controls);
  const settings = element('button', 'cookie-settings', copy.settings);
  settings.type = 'button';
  settings.setAttribute('aria-controls', 'cookie-banner');
  settings.setAttribute('aria-expanded', String(!banner.hidden));
  banner.id = 'cookie-banner';
  const status = element('span', 'cookie-status');
  status.setAttribute('role', 'status');
  const footer = document.querySelector('.footer-legal') || document.querySelector('.footer p');
  if (footer) footer.append(settings, status);
  else document.body.append(settings, status);
  document.body.append(banner);
  const show = () => {
    banner.hidden = false;
    settings.setAttribute('aria-expanded', 'true');
    deny.focus();
  };
  const hide = () => {
    banner.hidden = true;
    settings.setAttribute('aria-expanded', 'false');
  };
  const choose = next => {
    const hadFocus = banner.contains(document.activeElement);
    choice = next;
    try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch (_) {}
    if (next === 'allow') startTracking();
    else stopTracking();
    hide();
    status.textContent = copy.saved;
    if (hadFocus) settings.focus({ preventScroll: true });
  };
  settings.addEventListener('click', show);
  deny.addEventListener('click', () => choose('deny'));
  allow.addEventListener('click', () => choose('allow'));
  banner.addEventListener('keydown', event => {
    if (event.key === 'Escape' && choice) { hide(); settings.focus({ preventScroll: true }); }
  });
  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    choice = readChoice();
    if (choice === 'allow') { startTracking(); hide(); }
    else { stopTracking(); if (choice) hide(); else banner.hidden = false; }
  });
  if (choice === 'allow') startTracking();
  else stopTracking();

  // Only deliberate interactions. Never inspect or send form field values or link text.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || !tracking) return;
    if (link.protocol === 'tel:') send('contact_click', { method: 'phone' });
    else if (link.protocol === 'mailto:') send('contact_click', { method: 'email' });
    else if (link.hostname === 'www.google.com' && link.pathname.startsWith('/maps/')) send('directions_click');
    else if (link.closest('.language-switch') && ['sv', 'en'].includes(link.hreflang)) send('language_switch', { language: link.hreflang });
  });
  const form = document.getElementById('order-form');
  const markOrder = () => {
    if (live && tracking && choice === 'allow') {
      try { sessionStorage.setItem(ORDER_KEY, String(Date.now())); } catch (_) {}
    }
  };
  if (form) {
    form.addEventListener('submit', event => {
      if (!event.defaultPrevented && form.checkValidity()) markOrder();
    });
    // The English asynchronous flow marks the order only after a successful response.
    form.addEventListener('copain:order-sent', markOrder);
  }
})();
