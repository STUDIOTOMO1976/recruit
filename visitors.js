/* First visit per browser and recruiting section. No form, referrer, or URL data. */
(() => {
  'use strict';
  const counter = document.querySelector('[data-visitors]');
  if (!counter || document.documentElement.classList.contains('opening-graduate-guide')) return;
  const section = counter.dataset.visitors;
  const output = counter.querySelector('strong');
  const api = 'https://fujinoe-recruit-count.toom00.chatgpt.site/visits/' + section;
  const storageKey = 'fj-recruit-visit-v1:' + section;
  const save = value => localStorage.setItem(storageKey, value);
  const read = () => localStorage.getItem(storageKey);
  const fromGrad = section === 'career' && new URLSearchParams(location.search).get('from') === 'newgrad';
  function receipt() {
    if (fromGrad && location.hash === '#resume') return;
    try {
      const value = read();
      if (value === 'counted') return;
      if (/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value)) return value;
      const token = crypto.randomUUID();
      save(token);
      return token;
    } catch { return; } // Without durable storage, show the total without incrementing.
  }
  async function load() {
    const token = receipt();
    const ctl = new AbortController();
    const timeout = setTimeout(() => ctl.abort(), 7000);
    try {
      const response = await fetch(api, {
        method: token ? 'POST' : 'GET', body: token, credentials: 'omit', redirect: 'error',
        referrerPolicy: 'no-referrer', cache: 'no-store', signal: ctl.signal
      });
      if (!response.ok) throw Error('unavailable');
      const data = await response.json();
      if (data.section !== section || !Number.isSafeInteger(data.total) || data.total < (token ? 1 : 0)) throw Error('invalid');
      if (token) { try { if (read() === token) save('counted'); } catch {} }
      output.textContent = data.total.toLocaleString('ja-JP') + ' 人';
      counter.hidden = false;
    } catch {
      // Never substitute a simulated or a browser-local total.
      counter.hidden = true;
    } finally { clearTimeout(timeout); }
  }
  function start() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange',start);
    if (navigator.locks) navigator.locks.request(storageKey, load).catch(()=>{});
    else load();
  }
  if (!['https://studiotomo1976.github.io','https://www.fujinoe.com'].includes(location.origin)) return;
  document.addEventListener('visibilitychange',start);
  start();
  window.addEventListener('pageshow',e => { if (e.persisted) start(); });
})();

/* Aggregate recruiting sessions and job-board clicks separately from lifetime visits.
   Only one fixed event name leaves the browser. A click is not an application. */
(() => {
  'use strict';
  if (!['https://studiotomo1976.github.io', 'https://www.fujinoe.com'].includes(location.origin) ||
      document.documentElement.classList.contains('opening-graduate-guide') ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const section = document.querySelector('[data-visitors]')?.dataset.visitors;
  if (section !== 'career' && section !== 'newgrad') return;
  const query = new URLSearchParams(location.search);
  const key = 'fj-recruit-funnel-v1';
  const idle = 30 * 60 * 1000;
  const endpoint = 'https://fujinoe-recruit-count.toom00.chatgpt.site/events';
  let arriving = query.get('src') === 'fujinoe' || /^https:\/\/(?:www\.)?fujinoe\.com\//i.test(document.referrer);
  function emit(name) {
    fetch(endpoint, {
      method: 'POST', body: name, headers: { 'Content-Type': 'text/plain' },
      credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
      redirect: 'error', keepalive: true
    }).catch(() => {});
  }
  function record(outbound = false) {
    // Visiting the resume helper from the graduate site is not a career landing.
    if (!outbound && section === 'career' && query.get('from') === 'newgrad' && location.hash === '#resume') return;
    const update = () => {
      try {
        const now = Date.now();
        let state = JSON.parse(localStorage.getItem(key) || 'null');
        if (!Number.isFinite(state?.at) || now < state.at || now - state.at >= idle) state = {};
        state.at = now;
        if (arriving) state.official = true;
        arriving = false;
        const names = [section + '_session'];
        if (state.official) names.push(section + '_official');
        if (outbound) {
          names.push(section + '_outbound');
          if (state.official) names.push(section + '_official_outbound');
        }
        const fresh = names.filter(name => !state[name]);
        for (const name of fresh) state[name] = true;
        localStorage.setItem(key, JSON.stringify(state));
        fresh.forEach(emit);
      } catch {} // Without storage, skip tracking and keep navigation intact.
    };
    if (navigator.locks) navigator.locks.request(key, update).catch(() => {});
    else update();
  }
  function visit() {
    if (document.visibilityState === 'visible') record();
  }
  function activate(e) {
    if (!e.isTrusted || e.defaultPrevented || e.altKey || e.button !== (e.type === 'auxclick' ? 1 : 0)) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.hasAttribute('download') || a.protocol !== 'https:') return;
    const board = (a.host === 'job-gear.net' && /^\/fujinoe2?\//.test(a.pathname)) ||
      a.host === 'job.mynavi.jp' || a.host === 'job.rikunabi.com';
    if (board) record(true);
    else if (a.origin === location.origin) visit();
  }
  visit();
  document.addEventListener('visibilitychange', visit);
  window.addEventListener('pageshow', e => { if (e.persisted) visit(); });
  window.addEventListener('click', activate);
  window.addEventListener('auxclick', activate);
})();
