/* Jesenická Vyhlídka — napojení na CLARIX CRM (měření návštěv a poptávky z formuláře).
 * Klíč webu je z CRM: Nastavení → Weby a měření. Měřicí kód se načte jen se souhlasem s analytickými cookies
 * (window.loadCrmTracking volá lišta souhlasu). Poptávky z formuláře se posílají i bez souhlasu, přímo a bez měření. */
(() => {
  'use strict';
  const CRM = { origin: 'https://clarix-crm.onrender.com', key: 'zhlifEuiAXuxpPbX' };
  window.loadCrmTracking = () => {
    if (document.getElementById('crm-t')) return;
    const t = document.createElement('script');
    t.id = 'crm-t';
    t.async = true;
    t.src = `${CRM.origin}/api/t.js?k=${encodeURIComponent(CRM.key)}`;
    document.head.appendChild(t);
  };
  // Odeslání poptávky: přes měřicí kód (spáruje návštěvu s leadem), a když se nenačetl, přímo.
  // Souhlas a Meta cookies k leadu (pro Conversions API v CRM). fbp, fbc a meta_event_id jen se souhlasem Marketingové.
  const cookie = (n) => { const m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; };
  function withConsent(input) {
    const data = { ...input };
    const ok = !!(window.jvConsent && window.jvConsent.marketingove);
    data.souhlas_marketing = ok;
    if (ok) {
      const fbp = cookie('_fbp'), fbc = cookie('_fbc');
      if (fbp) data.fbp = fbp;
      if (fbc) data.fbc = fbc;
      if (!data.meta_event_id) delete data.meta_event_id;
    } else {
      delete data.meta_event_id; delete data.fbp; delete data.fbc;
    }
    return data;
  }
  async function sendLead(input) {
    const data = withConsent(input);
    if (window.clarixTrack?.lead) {
      const r = await window.clarixTrack.lead(data);
      if (r && r.error) throw new Error(r.error);
      return r;
    }
    const q = new URLSearchParams(location.search);
    const u = {};
    ['source', 'medium', 'campaign', 'content', 'term'].forEach((k) => { u[k] = q.get('utm_' + k) || ''; });
    const body = {
      ...data, k: CRM.key, u, p: location.pathname, h: location.host, lp: location.pathname,
      rf: document.referrer || '', gc: q.get('gclid') || '', fc: q.get('fbclid') || '',
      dv: innerWidth < 768 ? 'm' : innerWidth < 1100 ? 't' : 'd',
    };
    const r = await fetch(CRM.origin + '/api/t/lead', {
      method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body),
    }).then((x) => x.json());
    if (r && r.error) throw new Error(r.error);
    return r;
  }
  window.JV_CRM = { sendLead };
})();
