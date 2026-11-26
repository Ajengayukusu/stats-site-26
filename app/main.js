// Nusantara in Numbers — router and page behaviour.
// Hash routes keep the whole site in one static page with no server rules:
//   #/                 overview      #/people         people & society
//   #/economy          economy       #/provinces      the province table
//   #/province/<slug>  one province  #/about          sources and method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { provinces } from './data.js';
import { overviewPage, economyPage, peoplePage, provincesPage, provincePage, aboutPage, missingPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

function setActiveNav(route) {
  const top = route.split('/')[0] || '';
  navLinks.forEach((a) => {
    const target = (a.getAttribute('href') || '').replace('#/', '');
    a.classList.toggle('active', target === top || (top === 'province' && target === 'provinces'));
  });
}

// --- Province table: search, island filter and column sorting -------------
// Runs only on the provinces page; the elements exist only there.

function wireProvinceTable() {
  const table = document.getElementById('prov-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  const rows = [...tbody.querySelectorAll('tr')];
  const search = document.getElementById('prov-search');
  const island = document.getElementById('prov-island');
  const count = document.getElementById('prov-count');
  let sortKey = 3; // population, largest first, matches the page's story
  let sortDir = -1;

  function apply() {
    const q = search.value.trim().toLowerCase();
    const isl = island.value;
    const sorted = [...rows].sort((a, b) => {
      const cellA = a.children[sortKey];
      const cellB = b.children[sortKey];
      const type = table.querySelectorAll('th')[sortKey].dataset.type;
      const va = cellA.dataset.v, vb = cellB.dataset.v;
      const cmp = type === 'num' ? Number(va) - Number(vb) : String(va).localeCompare(String(vb));
      return cmp * sortDir;
    });
    let shown = 0;
    sorted.forEach((row) => {
      const matchesText = !q || row.dataset.name.includes(q) || row.children[1].dataset.v.toLowerCase().includes(q);
      const matchesIsland = !isl || row.dataset.island === isl;
      const visible = matchesText && matchesIsland;
      row.hidden = !visible;
      if (visible) shown++;
      tbody.appendChild(row);
    });
    const totalPop = sorted.filter((r) => !r.hidden).reduce((s, r) => s + Number(r.children[3].dataset.v), 0);
    count.textContent = `${shown} of ${rows.length} provinces · ${(totalPop / 1000).toFixed(1)} million people`;
    table.querySelectorAll('th').forEach((th, i) => {
      th.classList.toggle('sorted', i === sortKey);
      th.setAttribute('aria-sort', i === sortKey ? (sortDir === 1 ? 'ascending' : 'descending') : 'none');
      const label = th.textContent.replace(/ [▲▼]$/, '');
      th.textContent = i === sortKey ? `${label} ${sortDir === 1 ? '▲' : '▼'}` : label;
    });
  }

  table.querySelectorAll('th').forEach((th) => {
    th.addEventListener('click', () => {
      const key = Number(th.dataset.key);
      if (key === sortKey) sortDir = -sortDir;
      else { sortKey = key; sortDir = th.dataset.type === 'num' ? -1 : 1; }
      apply();
    });
  });
  search.addEventListener('input', apply);
  island.addEventListener('change', apply);
  apply();
}

// --- Router -----------------------------------------------------------------

const TITLES = {
  '': 'Nusantara in Numbers — Indonesia in statistics',
  economy: 'Economy | Nusantara in Numbers',
  people: 'People & society | Nusantara in Numbers',
  provinces: 'Provinces | Nusantara in Numbers',
  about: 'About & sources | Nusantara in Numbers',
};

function render() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/');
  const top = parts[0] || '';
  let html;
  if (top === '' ) { html = overviewPage(); document.title = TITLES['']; }
  else if (top === 'economy') { html = economyPage(); document.title = TITLES.economy; }
  else if (top === 'people') { html = peoplePage(); document.title = TITLES.people; }
  else if (top === 'provinces') { html = provincesPage(); document.title = TITLES.provinces; }
  else if (top === 'about') { html = aboutPage(); document.title = TITLES.about; }
  else if (top === 'province' && parts[1]) {
    const found = provinces.find((p) => p.slug === decodeURIComponent(parts[1]));
    html = found ? provincePage(found) : missingPage();
    document.title = found ? `${found.name} | Nusantara in Numbers` : 'Not found | Nusantara in Numbers';
  } else { html = missingPage(); document.title = 'Not found | Nusantara in Numbers'; }
  app.innerHTML = html;
  setActiveNav(hash);
  wireProvinceTable();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
