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
