// ═══════════════════════════════════════════
// InterventionAssistant — Standaardverslag op de homepage
// Zoek in de hero een procedure: het standaardverslag van het gekozen
// (of eerste) resultaat verschijnt rechts, invulbaar via verslag.js en
// direct te kopiëren. De procedurepagina's staan in de offline-cache,
// dus dit werkt ook zonder internet.
// ═══════════════════════════════════════════
(function () {
  const LAST_KEY = 'ia-home-verslag';
  const cache = new Map();          // url -> { nl, en, reports: [{label_nl,label_en,nl,en}] }
  let currentUrl = null, currentIdx = 0, timer = null;

  const $ = id => document.getElementById(id);
  const lang = () => { try { return localStorage.getItem('ia-lang') || 'nl'; } catch (e) { return 'nl'; } };

  function setBi(el, nl, en) {
    el.setAttribute('data-nl', nl);
    el.setAttribute('data-en', en || nl);
    el.innerHTML = lang() === 'en' ? (en || nl) : nl;
  }

  async function fetchProc(url) {
    if (cache.has(url)) return cache.get(url);
    const res = await fetch(url, { credentials: 'same-origin' });
    if (!res.ok) throw new Error(res.status);
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const h1 = doc.querySelector('.proc-header h1') || doc.querySelector('h1');
    const reports = [...doc.querySelectorAll('.verslag')].map((v, i) => {
      const wrap = v.closest('.verslag-wrap');
      let lab = wrap && wrap.previousElementSibling;
      const hasLab = lab && lab.classList.contains('acc-sublabel');
      return {
        label_nl: hasLab ? lab.getAttribute('data-nl') || lab.textContent : 'Verslag ' + (i + 1),
        label_en: hasLab ? lab.getAttribute('data-en') || lab.textContent : 'Report ' + (i + 1),
        nl: v.getAttribute('data-nl') || v.innerHTML,
        en: v.getAttribute('data-en') || v.getAttribute('data-nl') || v.innerHTML,
      };
    });
    const data = {
      nl: h1 ? (h1.getAttribute('data-nl') || h1.textContent) : url,
      en: h1 ? (h1.getAttribute('data-en') || h1.getAttribute('data-nl') || h1.textContent) : url,
      reports,
    };
    cache.set(url, data);
    return data;
  }

  function showReport(data, idx) {
    const r = data.reports[idx];
    const v = $('verslag-home');
    setBi(v, r.nl, r.en);
    delete v.dataset.enhanced;
    if (typeof enhanceVerslagen === 'function') enhanceVerslagen();
    const tabs = $('hp-tabs');
    tabs.querySelectorAll('button').forEach((b, i) => {
      b.classList.toggle('on', i === idx);
      b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
    });
  }

  async function load(url, remember) {
    if (!url || url === currentUrl) return;
    currentUrl = url;
    let data;
    try { data = await fetchProc(url); } catch (e) { return; }
    if (url !== currentUrl) return;              // inmiddels iets anders gekozen
    setBi($('hp-proc'), data.nl, data.en);
    const open = $('hp-open');
    open.href = url; open.hidden = false;
    const empty = $('hp-empty'), wrap = $('hp-wrap'), tabs = $('hp-tabs');
    if (!data.reports.length) {
      wrap.hidden = true; tabs.hidden = true; empty.hidden = false;
      $('hp').classList.remove('has-report');
      setBi(empty.querySelector('p'), 'Bij deze procedure hoort geen standaardverslag.', 'This procedure has no standard report.');
      return;
    }
    empty.hidden = true; wrap.hidden = false;
    $('hp').classList.add('has-report');
    tabs.innerHTML = '';
    if (data.reports.length > 1) {
      data.reports.forEach((r, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        setBi(b, r.label_nl, r.label_en);
        b.onclick = () => { currentIdx = i; showReport(data, i); };
        tabs.appendChild(b);
      });
      tabs.hidden = false;
    } else tabs.hidden = true;
    currentIdx = 0;
    showReport(data, 0);
    if (remember) { try { localStorage.setItem(LAST_KEY, url); } catch (e) {} }
  }

  function pick(results) {
    const item = results.querySelector('.search-result-item.active') || results.querySelector('.search-result-item');
    if (!item) return;
    clearTimeout(timer);
    timer = setTimeout(() => load(item.getAttribute('href'), true), 120);
  }

  function init() {
    const results = document.querySelector('.hero-results');
    if (!results || !$('hp')) return;
    // Nieuwe resultaten of een ander actief resultaat (pijltjes) → verslag bijwerken
    new MutationObserver(() => pick(results))
      .observe(results, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    // Met de muis over een resultaat: dat verslag tonen
    results.addEventListener('mouseover', e => {
      const a = e.target.closest('.search-result-item');
      if (!a) return;
      results.querySelectorAll('.search-result-item.active').forEach(x => x !== a && x.classList.remove('active'));
      a.classList.add('active');
    });
    let last = null;
    try { last = localStorage.getItem(LAST_KEY); } catch (e) {}
    if (last) load(last, false);
  }

  document.addEventListener('DOMContentLoaded', () => setTimeout(init, 0));
})();
