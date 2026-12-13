// ═══════════════════════════════════════════
// InterventionAssistant — Gedeelde navigatie
// Pas hier aan en alle pagina's volgen
// ═══════════════════════════════════════════

const NAV_ITEMS = [
  {
    label: 'Vasculair', label_en: 'Vascular',
    items: [
      { header: 'Arterieel', header_en: 'Arterial' },
      { label: 'EVAR', label_en: 'EVAR',  url: 'vasculair/evar.html' },
      { label: 'PTA ± stent beenvaten', label_en: 'PTA ± stent leg arteries',        url: 'vasculair/pta-beenvaten.html' },
      { label: 'rTPA acuut bedreigd been', label_en: 'rTPA acute limb ischaemia',      url: 'vasculair/rtpa-trombolyse.html' },
      { header: 'Embolisatie', header_en: 'Embolisation' },
      { label: 'Bronchiaalarterie embolisatie', label_en: 'Bronchial artery embolisation',  url: 'vasculair/bae.html' },
      { label: 'Miltembolisatie', label_en: 'Splenic artery embolisation', url: 'vasculair/miltembolisatie.html' },
      { label: 'Nierembolisatie', label_en: 'Renal artery embolisation', url: 'vasculair/nierembolisatie.html' },
      { label: 'Prostaatembolisatie', label_en: 'Prostate embolisation (PAE)',           url: 'vasculair/pae.html' },
      { label: 'Uterusembolisatie bij fluxus', label_en: 'Uterine embolisation (PPH)',  url: 'vasculair/uterusembolisatie.html' },
      { label: 'Uterusembolisatie bij myomen/adenomyose', label_en: 'Uterine embolisation (fibroids/adenomyosis)',  url: 'vasculair/uterusembolisatie-electief.html' },
      { label: 'Vena porta embolisatie (PVE)', label_en: 'Portal vein embolisation (PVE)', url: 'vasculair/vena-porta-embolisatie.html' },
      { header: 'Veneus', header_en: 'Venous' },
      { label: 'Centrale lijn (CVC)', label_en: 'Central venous catheter (CVC)',   url: 'vasculair/centrale-lijn.html' },
      { label: 'Dialysekatheter (getunneld)', label_en: 'Tunnelled dialysis catheter', url: 'vasculair/dialysekatheter.html' },
      { label: 'PICC-lijn plaatsing', label_en: 'PICC line placement',           url: 'vasculair/picc-lijn.html' },
      { label: 'Port-a-cath plaatsing', label_en: 'Port-a-cath placement',         url: 'vasculair/port-a-cath.html' },
      { label: 'Pulmonalis angiografie', label_en: 'Pulmonary angiography', url: 'vasculair/pulmonalis-angiografie.html' },
      { label: 'TIPS', label_en: 'TIPS', url: 'vasculair/tips.html' },
      { label: 'Vena cava filter', label_en: 'IVC filter',                        url: 'vasculair/vena-cava-filter.html' },
    ]
  },
  {
    label: 'Non-vasculair', label_en: 'Non-vascular',
    items: [
      { header: 'Urogenitaal', header_en: 'Urogenital' },
      { label: 'Antegrade JJ-katheter', label_en: 'Antegrade JJ stent',    url: 'non-vasculair/jj-katheter.html' },
      { label: 'Nierbiopt', label_en: 'Renal biopsy',                url: 'non-vasculair/nierbiopt.html' },
      { label: 'Percutane nefrostomie', label_en: 'Percutaneous nephrostomy',  url: 'non-vasculair/nefrostomie.html' },
      { label: 'Wissel nefrodrain', label_en: 'Nephrostomy exchange',        url: 'non-vasculair/wissel-nefrodrain.html' },
      { header: 'Lever & galwegen', header_en: 'Liver & biliary' },
      { label: 'Galblaasdrainage (cholecystostomie)', label_en: 'Cholecystostomy', url: 'non-vasculair/galblaasdrain.html' },
      { label: 'HJ-dilatatietraject', label_en: 'HJ dilatation pathway', url: 'non-vasculair/hj-dilatatie.html' },
      { label: 'Leverbiopt', label_en: 'Liver biopsy',                url: 'non-vasculair/leverbiopt.html' },
      { label: 'Levercyste scleroseren', label_en: 'Liver cyst sclerotherapy', url: 'non-vasculair/levercyste.html' },
      { label: 'PTCD galwegdrainage', label_en: 'PTCD biliary drainage',    url: 'non-vasculair/ptcd.html' },
      { label: 'Stentplaatsing galwegen', label_en: 'Biliary stenting',         url: 'non-vasculair/biliary-stenting.html' },
      { header: 'Drainage', header_en: 'Drainage' },
      { label: 'Abcesdrainage', label_en: 'Abscess drainage',            url: 'non-vasculair/abcesdrainage.html' },
      { label: 'Ascitesdrainage', label_en: 'Ascites drainage',          url: 'non-vasculair/ascitesdrainage.html' },
      { label: 'Permanente ascitesdrain (IPC)', label_en: 'Indwelling peritoneal catheter (IPC)', url: 'non-vasculair/permanente-ascitesdrain.html' },
      { label: 'Thoraxdrainage / pleurapunctie', label_en: 'Thoracic drainage / thoracentesis', url: 'non-vasculair/thoraxdrainage.html' },
      { header: 'Overig', header_en: 'Other' },
      { label: 'Lumbaalpunctie (doorlichting)', label_en: 'Lumbar puncture (fluoroscopy)', url: 'non-vasculair/lumbaalpunctie.html' },
      { label: 'Percutane gastrostomie (PRG)', label_en: 'Percutaneous gastrostomy (PRG)', url: 'non-vasculair/gastrostomie.html' },
      { label: 'Schildklierablatie (RFA)', label_en: 'Thyroid ablation (RFA)', url: 'non-vasculair/ablatie-schildklier.html' },
      { label: 'Sclerosering Morel-Lavallée', label_en: 'Morel-Lavallée sclerotherapy', url: 'non-vasculair/morel-lavallee.html' },
      { label: 'Sclerosering schildkliercyste', label_en: 'Thyroid cyst sclerotherapy', url: 'non-vasculair/schildkliercyste.html' },
      { label: 'Wervelbiopt', label_en: 'Vertebral biopsy', url: 'non-vasculair/wervelbiopt.html' },
    ]
  },
  {
    label: 'Oncologie', label_en: 'Oncology',
    dot: '#7b4fa6',
    items: [
      { label: 'Leverablatie (RFA/MWA)', label_en: 'Liver ablation (RFA/MWA)', url: 'oncologie/ablatie-lever.html' },
      { label: 'TACE', label_en: 'TACE',              url: 'oncologie/tace.html', soon: true },
      { label: 'Y-90 / SIRT', label_en: 'Y-90 / SIRT',       url: 'oncologie/y90.html', soon: true },
    ]
  },
  {
    label: 'MDO', label_en: 'MDT',
    dot: '#6040a0',
    items: [
      { label: 'Aorta MDO', label_en: 'Aortic MDT', url: 'mdo/aorta-mdo.html' },
      { label: 'Leverablatie MDO', label_en: 'Liver Ablation MDT', url: 'mdo/leverablatie-mdo.html' },
      { label: 'Shunt MDO', label_en: 'Shunt MDT',         url: 'mdo/shunt-mdo.html' },
      { label: 'Vaatchirurgie MDO — Bekken/Been', label_en: 'Vascular MDT — Pelvic/Leg', url: 'mdo/vaatchirurgie-mdo.html' },
      { label: 'Visceraal MDO — Mesenteriaal', label_en: 'Visceral MDT — Mesenteric', url: 'mdo/visceraal-mdo.html' },
    ]
  },
  {
    label: 'Materiaal', label_en: 'Equipment',
    dot: '#6040a0',
    items: [
      { label: 'Overzicht materiaal', label_en: 'Equipment overview', url: 'materiaal/index.html' },
      { label: 'Antistolling bij interventies', label_en: 'Anticoagulation in interventions', url: 'materiaal/antistolling.html' },
      { label: 'Angioset', label_en: 'Angio set',            url: 'materiaal/angioset.html' },
      { label: 'Closure devices', label_en: 'Closure devices', url: 'materiaal/closure-devices.html' },
      { label: 'Draden', label_en: 'Guidewires',              url: 'materiaal/draden.html' },
      { label: 'Embolisatiematerialen', label_en: 'Embolization materials', url: 'materiaal/embolisatiematerialen.html' },
      { label: 'Sheaths & Katheters', label_en: 'Sheaths & Catheters', url: 'materiaal/sheaths-en-katheters.html' },
    ]
  },
  {
    // Directe link, geen uitklapmenu
    label: 'VGT oefenen', label_en: 'VGT practice',
    url: 'oefenen/index.html',
  }
];

function getPrefix() {
  const parts = window.location.pathname.replace(/^\//, '').split('/');
  return parts.length >= 2 && parts[parts.length - 1] !== '' ? '../' : '';
}

function getDotClass(label) {
  if (label === 'Vasculair') return 'vasc';
  if (label === 'Non-vasculair') return 'nonvasc';
  if (label === 'Oncologie') return 'onco';
  return 'mat';
}

// Veilige taalbepaling (lang.js kan later laden)
function navLang() {
  try { return (typeof getLang === 'function') ? getLang() : (localStorage.getItem('ia-lang') || 'nl'); }
  catch (e) { return 'nl'; }
}

// Helper: render een tweetalig label als <span> met data-nl/data-en
function biLabel(nl, en) {
  const enText = (en || nl).replace(/"/g, '&quot;');
  const nlText = nl.replace(/"/g, '&quot;');
  return `<span data-nl="${nlText}" data-en="${enText}">${navLang() === 'en' ? (en || nl) : nl}</span>`;
}

// "binnenkort" / "coming soon" tweetalig
function biSoon() {
  return `<span data-nl="binnenkort" data-en="coming soon">${navLang() === 'en' ? 'coming soon' : 'binnenkort'}</span>`;
}

function buildNav() {
  const prefix = getPrefix();
  const curPath = window.location.pathname;
  const nav = document.querySelector('nav');
  if (!nav) return;

  const logo = `<a class="logo" href="${prefix}index.html">Intervention<span>Assistant</span></a>`;

  const dropdowns = NAV_ITEMS.map((group, i) => {
    if (group.url) {
      const cur = curPath.endsWith(group.url) || curPath.includes('/' + group.url.split('/')[0] + '/');
      return `<div class="nav-item"><a class="nav-btn${cur ? ' current' : ''}" href="${prefix + group.url}">${biLabel(group.label, group.label_en)}</a></div>`;
    }
    const ddId = 'dd-' + i;
    const dotClass = group.dot ? '' : getDotClass(group.label);
    const dotStyle = group.dot ? `style="background:${group.dot}"` : '';

    const renderItem = (item) => {
      const url = prefix + item.url;
      if (item.soon) {
        return `<div class="dropdown-item" style="color:var(--muted);cursor:default">
          <span class="dropdown-dot ${dotClass}" ${dotStyle} style="opacity:0.3"></span>
          ${biLabel(item.label, item.label_en)}<span style="font-size:0.68rem;margin-left:auto">${biSoon()}</span>
        </div>`;
      }
      const badge = item.badge ? `<span class="dropdown-badge">${item.badge}</span>` : '';
      return `<a class="dropdown-item" href="${url}">
        <span class="dropdown-dot ${dotClass}" ${dotStyle}></span>
        ${biLabel(item.label, item.label_en)}${badge}
      </a>`;
    };
    // Groepeer items onder hun subkopje. Items vóór het eerste subkopje
    // (of in groepen zonder subkopjes) horen bij een naamloze groep.
    const groups = [];
    let current = null;
    group.items.forEach(item => {
      if (item.header) {
        current = { header: item, items: [] };
        groups.push(current);
      } else {
        if (!current) { current = { header: null, items: [] }; groups.push(current); }
        current.items.push(item);
      }
    });
    const itemsHTML = groups.map((g, gi) => {
      const body = g.items.map(renderItem).join('');
      if (!g.header) return body;
      const subId = ddId + '-sub-' + gi;
      const active = g.items.some(it => it.url && curPath.endsWith(it.url.split('/').pop()));
      const op = active ? ' open' : '';
      return `<div class="dropdown-subhead${op}" onclick="toggleSubcat('${subId}')">
        ${biLabel(g.header.header, g.header.header_en)}<span class="subhead-chevron">▾</span>
      </div>
      <div class="dropdown-subitems${op}" id="${subId}">${body}</div>`;
    }).join('');

    return `<div class="nav-item">
      <button class="nav-btn" type="button" aria-expanded="false" aria-controls="${ddId}" onclick="toggleDropdown('${ddId}')">${biLabel(group.label, group.label_en)} <span class="chevron">▾</span></button>
      <div class="dropdown" id="${ddId}">${itemsHTML}</div>
    </div>`;
  }).join('');

  const search = `<div class="nav-search-wrap">
    <input class="nav-search-input"
      type="search" aria-label="Zoek procedure"
      placeholder="Zoek procedure  /"
      data-placeholder-nl="Zoek procedure  /"
      data-placeholder-en="Search procedure  /"
      autocomplete="off">
    <div class="search-results"></div>
  </div>
  <button id="lang-btn" class="chip-btn" type="button" onclick="toggleLang()" title="Switch to English">EN</button>
  <button id="theme-btn" class="chip-btn" type="button" onclick="toggleTheme()" title="Licht/donker" aria-label="Licht of donker thema">${themeIcon()}</button>`;

  const hamburger = `<button class="hamburger" type="button" onclick="toggleMobileMenu()" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu">
    <span></span><span></span><span></span>
  </button>`;

  const mobileItems = NAV_ITEMS.map((group, gi0) => {
    if (group.url) {
      return `<div class="mob-group-label">${biLabel(group.label, group.label_en)}</div>
      <a class="mob-item" href="${prefix + group.url}" onclick="closeMobileMenu()">
        <span class="dropdown-dot nonvasc"></span>${biLabel(group.label === 'VGT oefenen' ? 'Naar de oefenomgeving' : group.label, group.label === 'VGT oefenen' ? 'Open the practice app' : group.label_en)}
      </a>`;
    }
    const dotClass = group.dot ? '' : getDotClass(group.label);
    const dotStyle = group.dot ? `style="background:${group.dot}"` : '';
    const header = `<div class="mob-group-label">${biLabel(group.label, group.label_en)}</div>`;
    const renderItem = (item) => {
      const url = prefix + item.url;
      if (item.soon) {
        return `<div class="mob-item" style="color:var(--muted);cursor:default">
          <span class="dropdown-dot ${dotClass}" ${dotStyle} style="opacity:0.3"></span>
          ${biLabel(item.label, item.label_en)}<span style="font-size:0.68rem;margin-left:auto">${biSoon()}</span>
        </div>`;
      }
      const badge = item.badge ? `<span class="dropdown-badge">${item.badge}</span>` : '';
      return `<a class="mob-item" href="${url}" onclick="closeMobileMenu()">
        <span class="dropdown-dot ${dotClass}" ${dotStyle}></span>
        ${biLabel(item.label, item.label_en)}${badge}
      </a>`;
    };
    const subgroups = [];
    let cur = null;
    group.items.forEach(item => {
      if (item.header) { cur = { header: item, items: [] }; subgroups.push(cur); }
      else { if (!cur) { cur = { header: null, items: [] }; subgroups.push(cur); } cur.items.push(item); }
    });
    const items = subgroups.map((g, gi) => {
      const body = g.items.map(renderItem).join('');
      if (!g.header) return body;
      const subId = 'mob-' + gi0 + '-sub-' + gi;
      const active = g.items.some(it => it.url && curPath.endsWith(it.url.split('/').pop()));
      const op = active ? ' open' : '';
      return `<div class="mob-subhead${op}" onclick="toggleSubcat('${subId}')">
        ${biLabel(g.header.header, g.header.header_en)}<span class="subhead-chevron">▾</span>
      </div>
      <div class="mob-subitems${op}" id="${subId}">${body}</div>`;
    }).join('');
    return header + items;
  }).join('');

  const mobileMenu = `<div class="mobile-menu" id="mobile-menu">
    <div class="mob-search-wrap">
      <input class="mob-search-input" type="search" aria-label="Zoek procedure" placeholder="Zoek procedure" data-placeholder-nl="Zoek procedure" data-placeholder-en="Search procedure" autocomplete="off">
    </div>
    ${mobileItems}
  </div>`;

  nav.innerHTML = logo + `<div class="nav-links">` + dropdowns + `</div>` + search + hamburger;

  const existing = document.getElementById('mobile-menu');
  if (existing) existing.remove();
  nav.insertAdjacentHTML('afterend', mobileMenu);

  // Pas direct de juiste taal toe op de zojuist gebouwde nav (timing-onafhankelijk)
  if (typeof applyLang === 'function') {
    applyLang(navLang());
    if (typeof updateLangBtn === 'function') updateLangBtn(navLang());
  }

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('open'));
    }
    if (!e.target.closest('.mobile-menu') && !e.target.closest('.hamburger')) {
      closeMobileMenu();
    }
  });
}

function toggleDropdown(id) {
  const dd = document.getElementById(id), btn = dd.previousElementSibling, isOpen = dd.classList.contains('open');
  document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.nav-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
  if (!isOpen) { dd.classList.add('open'); btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
}

function toggleSubcat(id) {
  const box = document.getElementById(id);
  if (!box) return;
  const head = box.previousElementSibling;
  const open = box.classList.toggle('open');
  if (head) head.classList.toggle('open', open);
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const ham = document.querySelector('.hamburger');
  if (menu) { const o = menu.classList.toggle('open'); ham.classList.toggle('open', o); ham.setAttribute('aria-expanded', o ? 'true' : 'false'); }
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const ham = document.querySelector('.hamburger');
  if (menu) menu.classList.remove('open');
  if (ham) { ham.classList.remove('open'); ham.setAttribute('aria-expanded', 'false'); }
}

document.addEventListener('DOMContentLoaded', buildNav);

// ═══════════════════════════════════════════
// Toetsenbord: klikbare <div>'s (accordions, subkopjes, lijstitems)
// bedienbaar maken met Tab + Enter/Spatie, en aria-expanded bijhouden.
// Werkt op alle pagina's zonder de HTML per pagina aan te passen.
// ═══════════════════════════════════════════
function enhanceKeyboard(root) {
  (root || document).querySelectorAll('[onclick]:not(a):not(button):not(input)').forEach(el => {
    if (el.dataset.kb) return;
    el.dataset.kb = '1';
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });
  (root || document).querySelectorAll('.accordion > .acc-header').forEach(h => {
    const acc = h.parentElement;
    const sync = () => h.setAttribute('aria-expanded', acc.classList.contains('open') ? 'true' : 'false');
    sync();
    if (!h.dataset.kbObs) { h.dataset.kbObs = '1'; new MutationObserver(sync).observe(acc, { attributes: true, attributeFilter: ['class'] }); }
  });
}
document.addEventListener('DOMContentLoaded', () => { enhanceKeyboard(); setTimeout(() => enhanceKeyboard(), 0); });

// "/" focust het zoekveld (hero op de homepage, anders de nav); Esc sluit menu's
document.addEventListener('keydown', e => {
  const t = e.target;
  const typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const target = [document.querySelector('.hero-search input'), document.querySelector('.nav-search-input'), document.querySelector('.mob-search-input')]
      .find(x => x && x.offsetParent !== null);
    if (target) { e.preventDefault(); target.focus(); target.select(); }
    else if (document.querySelector('.hamburger')) { e.preventDefault(); toggleMobileMenu(); const m = document.querySelector('.mob-search-input'); if (m) m.focus(); }
  }
  if (e.key === 'Escape') {
    document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    document.querySelectorAll('.nav-btn.open').forEach(b => { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); });
    closeMobileMenu();
  }
});
// lang.js wordt apart geladen en initialiseert na buildNav

// Vercel Web Analytics
(function() {
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();

// ═══════════════════════════════════════════
// Donkere modus
// ═══════════════════════════════════════════
function initTheme() {
  const saved = localStorage.getItem('ia-theme');
  const theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
}
function toggleTheme() {
  const cur = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('ia-theme', next);
  updateThemeBtn();
}
const ICON_MOON = "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>";
const ICON_SUN = "<circle cx=\"12\" cy=\"12\" r=\"4\"/> <path d=\"M12 2v2\"/> <path d=\"M12 20v2\"/> <path d=\"m4.93 4.93 1.41 1.41\"/> <path d=\"m17.66 17.66 1.41 1.41\"/> <path d=\"M2 12h2\"/> <path d=\"M20 12h2\"/> <path d=\"m6.34 17.66-1.41 1.41\"/> <path d=\"m19.07 4.93-1.41 1.41\"/>";
function themeIcon() {
  const dark = document.documentElement.dataset.theme === 'dark';
  return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (dark ? ICON_SUN : ICON_MOON) + '</svg>';
}
function updateThemeBtn() {
  const btn = document.getElementById('theme-btn');
  if (btn) btn.innerHTML = themeIcon();
}
initTheme();
document.addEventListener('DOMContentLoaded', updateThemeBtn);

// ═══════════════════════════════════════════
// Service worker — offline ondersteuning (PWA)
// ═══════════════════════════════════════════
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((reg) => {
      // Controleer bij elke paginalading op een nieuwe versie
      reg.update().catch(() => {});
    }).catch(() => {});
  });

  // Zodra een nieuwe service worker het overneemt: één keer herladen,
  // zodat de verse bestanden meteen actief zijn.
  let herladen = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (herladen) return;
    herladen = true;
    window.location.reload();
  });
}

// ═══════════════════════════════════════════
// Site-brede footer met disclaimer-link
// Wordt automatisch op elke pagina geplaatst, dus ook op nieuwe pagina's.
// ═══════════════════════════════════════════
function buildFooter() {
  if (document.querySelector('.site-footer')) return;

  const path = window.location.pathname;
  const depth = (path.match(/\//g) || []).length - 1;
  const prefix = depth > 0 ? '../'.repeat(depth) : '';

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML =
    `<a href="${prefix}disclaimer.html" data-nl="Disclaimer" data-en="Disclaimer">Disclaimer</a>` +
    `<span class="foot-warn" data-nl="Niet-gevalideerd naslagwerk. Richtlijnen en lokale protocollen zijn leidend."` +
    ` data-en="Unvalidated reference. Guidelines and local protocols take precedence.">` +
    `Niet-gevalideerd naslagwerk. Richtlijnen en lokale protocollen zijn leidend.</span>`;

  document.body.appendChild(footer);

  const lang = localStorage.getItem('ia-lang') || 'nl';
  if (typeof applyLang === 'function') applyLang(lang);
}
document.addEventListener('DOMContentLoaded', buildFooter);
