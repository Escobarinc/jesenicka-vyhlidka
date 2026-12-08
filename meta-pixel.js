/* Jesenická Vyhlídka – Meta Pixel (datová sada 1206394765412757, portfolio ARKEMAX BROKERS).
 * Načte se jen se souhlasem „Marketingové“ (volá cookies.js přes window.loadMetaPixel).
 * Měří PageView a Lead po úspěšném odeslání poptávky do CRM. Žádné osobní údaje se do pixelu neposílají. */
(() => {
  'use strict';
  const PIXEL_ID = '1206394765412757';
  window.loadMetaPixel = () => {
    if (window.fbq) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  };
  // ID události pro párování s CRM (budoucí Conversions API) – vytvoří se vždy, i bez souhlasu.
  window.jvNewEventId = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
  // Lead jen se souhlasem a jen po úspěšném odeslání poptávky.
  window.jvMetaLead = (eventID) => {
    if (!(window.jvConsent && window.jvConsent.marketingove) || typeof window.fbq !== 'function') return;
    window.fbq('track', 'Lead', {}, { eventID });
  };
})();
