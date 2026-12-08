// InterventionAssistant — Zoekfunctie
// Detecteert automatisch of we in een submap zitten

function initSearch() {
  if (typeof Fuse === 'undefined' || typeof PROCEDURES === 'undefined') {
    setTimeout(initSearch, 50);
    return;
  }

  const fuse = new Fuse(PROCEDURES, {
    keys: [
      { name: 'naam', weight: 0.5 },
      { name: 'trefwoorden', weight: 0.4 },
      { name: 'subcategorie', weight: 0.1 }
    ],
    threshold: 0.35,
    includeScore: true,
    minMatchCharLength: 2
  });

  // Detecteer submap: pad heeft meer dan 2 segmenten na de hostname
  const pathParts = window.location.pathname.replace(/^\//, '').split('/');
  const inSubdir = pathParts.length >= 2 && pathParts[pathParts.length - 1] !== '';
  const prefix = inSubdir ? '../' : '';

  function renderResults(query, container) {
    if (!query || query.length < 2) {
      container.classList.remove('open');
      container.innerHTML = '';
      return;
    }

    const results = fuse.search(query).slice(0, 6);

    if (results.length === 0) {
      const en = (localStorage.getItem('ia-lang') || 'nl') === 'en';
      const q = query.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      container.innerHTML = `<div class="search-no-result">${en ? 'No results for' : 'Geen resultaten voor'} "${q}"</div>`;
      container.classList.add('open');
      return;
    }

    container.innerHTML = results.map(r => {
      const p = r.item;
      const url = prefix + p.url;
      return `<a class="search-result-item" role="option" href="${url}">
        <div>
          <div class="search-result-name">${p.naam}</div>
          <div class="search-result-cat">${p.categorie} · ${p.subcategorie}</div>
        </div>
        <span class="search-result-tag ${p.tag}">${p.categorie}</span>
      </a>`;
    }).join('');

    container.classList.add('open');
  }

  // Pijltjes kiezen een resultaat, Enter opent het (zonder keuze: het eerste), Esc sluit
  function keyNav(input, container) {
    input.addEventListener('keydown', e => {
      const items = [...container.querySelectorAll('.search-result-item')];
      if (!container.classList.contains('open') || !items.length) {
        if (e.key === 'Enter') { renderResults(input.value.trim(), container); }
        return;
      }
      let i = items.findIndex(a => a.classList.contains('active'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i <= 0 ? items.length - 1 : i - 1);
        items.forEach((a, k) => a.classList.toggle('active', k === i));
        items[i].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        window.location = (items[i] || items[0]).href;
      } else if (e.key === 'Escape') {
        container.classList.remove('open');
      }
    });
  }

  // Nav zoekbalk
  const navInput = document.querySelector('.nav-search-input');
  const navResults = document.querySelector('.nav-search-wrap .search-results');

  if (navInput && navResults) {
    navInput.addEventListener('input', () => renderResults(navInput.value.trim(), navResults));
    navInput.addEventListener('focus', () => {
      if (navInput.value.trim().length >= 2) navResults.classList.add('open');
    });
    keyNav(navInput, navResults);
  }

  // Hero zoekbalk (alleen homepage)
  const heroInput = document.querySelector('.hero-search input');
  const heroResults = document.querySelector('.hero-results');
  const heroBtn = document.querySelector('.hero-search button');

  if (heroInput && heroResults) {
    heroInput.addEventListener('input', () => renderResults(heroInput.value.trim(), heroResults));
    heroInput.addEventListener('focus', () => {
      if (heroInput.value.trim().length >= 2) heroResults.classList.add('open');
    });
    keyNav(heroInput, heroResults);
    if (heroBtn) {
      heroBtn.addEventListener('click', () => renderResults(heroInput.value.trim(), heroResults));
    }
  }

  // Zoekveld in het mobiele menu
  const mobInput = document.querySelector('.mob-search-input');
  if (mobInput && !document.querySelector('.mob-search-results')) {
    const mobResults = document.createElement('div');
    mobResults.className = 'search-results mob-search-results';
    mobInput.parentElement.appendChild(mobResults);
    mobInput.addEventListener('input', () => renderResults(mobInput.value.trim(), mobResults));
    keyNav(mobInput, mobResults);
  }

  // Sluit dropdowns bij klik buiten
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search-wrap') && navResults) {
      navResults.classList.remove('open');
    }
    if (!e.target.closest('.hero-search') && heroResults) {
      heroResults.classList.remove('open');
    }
  });
}

document.addEventListener('DOMContentLoaded', initSearch);
