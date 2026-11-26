// Page templates. Each function returns the HTML for one route, built from
// data.js and charts.js. Values are escaped before they reach the page.
// Routes: #/ overview, #/economy, #/people, #/provinces,
// #/province/<slug>, #/about.

import {
  country, headlines, populationSeries, gdpGrowthSeries, inflationSeries,
  gdpSectors, economyFacts, agePyramid, religions, peopleFacts,
  provinces, provinceSource, sources, readingNotes,
} from './data.js';
import { barChart, lineChart, donutChart, pyramidChart, rankBars, fmt } from './charts.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const sourceLine = (text) => `<p class="source">Source: ${esc(text)}</p>`;

function kpiCards() {
  return `<div class="kpis">${headlines
    .map((h) => `<article class="kpi"><p class="kpi-label">${esc(h.label)}</p><p class="kpi-value">${esc(h.value)}</p><p class="kpi-note">${esc(h.note)}</p><p class="kpi-source">${esc(h.source)}</p></article>`)
    .join('')}</div>`;
}

function factGrid(facts) {
  return `<div class="facts">${facts
    .map((f) => `<article class="fact"><p class="fact-label">${esc(f.label)}</p><p class="fact-value">${esc(f.value)}</p>${f.note ? `<p class="fact-note">${esc(f.note)}</p>` : ''}<p class="kpi-source">${esc(f.source)}</p></article>`)
    .join('')}</div>`;
}

export function overviewPage() {
  const top = [...provinces].sort((a, b) => b.population - a.population).slice(0, 10)
    .map((p) => ({ label: p.name, value: p.population, display: `${fmt(p.population / 1000, 1)} million` }));
  return `
<section class="hero">
  <p class="hero-eyebrow">National statistics · Republic of Indonesia</p>
  <h1>${esc(country.siteName)}</h1>
  <p class="hero-lede">${esc(country.tagline)} One country of ${esc(country.islands)} islands, ${esc(country.languages)} living languages and ${country.timeZones} time zones — here are the numbers that describe it, each with its source and year.</p>
  <div class="hero-facts">
    <span>Capital: <strong>${esc(country.capital)}</strong></span>
    <span>Land area: <strong>${fmt(country.landAreaKm2)} km²</strong></span>
    <span>Provinces: <strong>38</strong></span>
    <span>Population density: <strong>148 per km²</strong></span>
  </div>
</section>
${kpiCards()}
<section class="panel">
  <h2>${esc(populationSeries.title)}</h2>
  <p class="panel-sub">Indonesia is the world's fourth most populous country. Growth has slowed from over 2% a year in the 1970s to about 0.8% today, but the count still adds roughly two million people a year.</p>
  ${lineChart(populationSeries)}
  ${sourceLine(populationSeries.source)}
</section>
<div class="two-col">
  <section class="panel">
    <h2>${esc(gdpGrowthSeries.title)}</h2>
    <p class="panel-sub">Five percent growth is the modern Indonesian normal — the 2020 pandemic year is the only contraction in this window.</p>
    ${barChart(gdpGrowthSeries)}
    ${sourceLine(gdpGrowthSeries.source)}
    <p><a class="more-link" href="#/economy">More on the economy &rarr;</a></p>
  </section>
  <section class="panel">
    <h2>Ten largest provinces by population</h2>
    <p class="panel-sub">Three Javanese provinces alone hold 125 million people — 46% of the country on 7% of its land.</p>
    ${rankBars(top, { title: 'Ten largest provinces by population, 2020 census' })}
    ${sourceLine('BPS Population Census 2020')}
    <p><a class="more-link" href="#/provinces">All 38 provinces, searchable &rarr;</a></p>
  </section>
</div>`;
}

export function economyPage() {
  return `
<section class="page-head">
  <p class="hero-eyebrow">Economy</p>
  <h1>An economy of US$1.4 trillion, growing at 5%</h1>
  <p class="hero-lede">Indonesia is Southeast Asia's largest economy. Growth held at 5.03% in 2024 while inflation fell to 1.57%, its lowest in this ten-year window — the combination the central bank aims for.</p>
</section>
<div class="two-col">
  <section class="panel">
    <h2>${esc(gdpGrowthSeries.title)}</h2>
    ${barChart(gdpGrowthSeries)}
    ${sourceLine(gdpGrowthSeries.source)}
  </section>
  <section class="panel">
    <h2>${esc(inflationSeries.title)}</h2>
    <p class="panel-sub">The 2022 spike to 5.51% followed the subsidised fuel price rise; by December 2024 inflation was back under 2%.</p>
    ${barChart(inflationSeries)}
    ${sourceLine(inflationSeries.source)}
  </section>
</div>
<section class="panel">
  <h2>${esc(gdpSectors.title)}</h2>
  <p class="panel-sub">Manufacturing is still the single largest industry, but trade, transport and digital services grow faster. Shares of GDP at current prices.</p>
  ${donutChart(gdpSectors.parts, { title: gdpSectors.title, centerTop: 'GDP', centerBottom: '2024' })}
  ${sourceLine(gdpSectors.source)}
</section>
<section class="panel">
  <h2>Trade, work and money — the figures behind the headlines</h2>
  ${factGrid(economyFacts)}
</section>`;
}

export function peoplePage() {
  return `
<section class="page-head">
  <p class="hero-eyebrow">People &amp; society</p>
  <h1>Young, urbanising, and mostly online</h1>
  <p class="hero-lede">Half of Indonesians are under 30.2 years old. The wide base of the pyramid is the demographic dividend: a generation now in school and first jobs, with comparatively few elderly to support — a window demographers expect to stay open into the 2030s.</p>
</section>
<section class="panel">
  <h2>${esc(agePyramid.title)}</h2>
  <p class="panel-sub">Share of the population in each age band, percent. The bulge sits at ages 10 to 29.</p>
  ${pyramidChart(agePyramid)}
  ${sourceLine(agePyramid.source)}
</section>
<div class="two-col">
  <section class="panel">
    <h2>${esc(religions.title)}</h2>
    <p class="panel-sub">Indonesia has the world's largest Muslim population, and six officially recognised religions. Bali is majority Hindu; parts of the east are majority Christian.</p>
    ${donutChart(religions.parts, { title: religions.title, centerTop: '281.6m', centerBottom: 'people' })}
    ${sourceLine(religions.source)}
  </section>
  <section class="panel">
    <h2>Health, learning and daily life</h2>
    ${factGrid(peopleFacts.slice(0, 6))}
  </section>
</div>
<section class="panel">
  <h2>More of the picture</h2>
  ${factGrid(peopleFacts.slice(6))}
</section>`;
}

// One province row. data-* attributes carry the raw numbers the sorter in
// main.js reads, so sorting never has to parse display text.
export function provinceRow(p) {
  const density = Math.round(p.population * 1000 / p.areaKm2);
  return `<tr data-name="${esc(p.name.toLowerCase())}" data-island="${esc(p.island)}">
  <td data-v="${esc(p.name)}"><a href="#/province/${p.slug}">${esc(p.name)}</a></td>
  <td data-v="${esc(p.capital)}">${esc(p.capital)}</td>
  <td data-v="${esc(p.island)}">${esc(p.island)}</td>
  <td class="num" data-v="${p.population}">${fmt(p.population)}</td>
  <td class="num" data-v="${p.areaKm2}">${fmt(p.areaKm2)}</td>
  <td class="num" data-v="${density}">${fmt(density)}</td>
  <td class="num" data-v="${p.hdi}">${p.hdi.toFixed(1)}</td>
</tr>`;
}

export function provincesPage() {
  const islands = [...new Set(provinces.map((p) => p.island))];
  return `
<section class="page-head">
  <p class="hero-eyebrow">Provinces</p>
  <h1>38 provinces, one table</h1>
  <p class="hero-lede">Search by name or capital, filter by island group, and click any column heading to sort. Population is in thousands (2020 census); density is people per km²; HDI is the BPS Human Development Index, 2024. Click a province name for its own page.</p>
</section>
<section class="panel">
  <div class="table-tools">
    <label class="tool">Search <input id="prov-search" type="search" placeholder="e.g. Java, Medan, Bali" autocomplete="off"></label>
    <label class="tool">Island group
      <select id="prov-island">
        <option value="">All of Indonesia</option>
        ${islands.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join('')}
      </select>
    </label>
    <p class="tool-count" id="prov-count" role="status"></p>
  </div>
  <div class="table-scroll">
  <table class="prov-table" id="prov-table">
    <thead><tr>
      <th data-key="0" data-type="text">Province</th>
      <th data-key="1" data-type="text">Capital</th>
      <th data-key="2" data-type="text">Island group</th>
      <th data-key="3" data-type="num" class="num">Population (000)</th>
      <th data-key="4" data-type="num" class="num">Area (km²)</th>
      <th data-key="5" data-type="num" class="num">Density /km²</th>
      <th data-key="6" data-type="num" class="num">HDI 2024</th>
    </tr></thead>
    <tbody>${provinces.map(provinceRow).join('')}</tbody>
  </table>
  </div>
  ${sourceLine(provinceSource)}
</section>`;
}

export function provincePage(p) {
  const density = Math.round(p.population * 1000 / p.areaKm2);
  const share = (p.population / 270202 * 100);
  const byPop = [...provinces].sort((a, b) => b.population - a.population);
  const rank = byPop.findIndex((x) => x.slug === p.slug) + 1;
  const peers = byPop.filter((x) => x.island === p.island).slice(0, 6)
    .map((x) => ({ label: x.name, value: x.population, display: `${fmt(x.population / 1000, 1)}m` }));
  return `
<section class="page-head">
  <p class="hero-eyebrow">Province · ${esc(p.island)}</p>
  <h1>${esc(p.name)}</h1>
  <p class="hero-lede">Capital: <strong>${esc(p.capital)}</strong>. Ranked ${rank} of 38 provinces by population, holding ${share.toFixed(1)}% of the national total.</p>
  <p><a class="more-link" href="#/provinces">&larr; Back to all provinces</a></p>
</section>
<div class="kpis kpis-4">
  <article class="kpi"><p class="kpi-label">Population (2020 census)</p><p class="kpi-value">${fmt(p.population * 1000)}</p><p class="kpi-note">${fmt(p.population)} thousand people</p><p class="kpi-source">BPS, 2020</p></article>
  <article class="kpi"><p class="kpi-label">Land area</p><p class="kpi-value">${fmt(p.areaKm2)} km²</p><p class="kpi-note">${(p.areaKm2 / country.landAreaKm2 * 100).toFixed(1)}% of Indonesia</p><p class="kpi-source">BPS</p></article>
  <article class="kpi"><p class="kpi-label">Population density</p><p class="kpi-value">${fmt(density)} /km²</p><p class="kpi-note">National average is 148 /km²</p><p class="kpi-source">BPS, 2020</p></article>
  <article class="kpi"><p class="kpi-label">Human Development Index</p><p class="kpi-value">${p.hdi.toFixed(1)}</p><p class="kpi-note">National figure is about 75.0</p><p class="kpi-source">BPS, 2024</p></article>
</div>
<section class="panel">
  <h2>${esc(p.name)} among the ${esc(p.island)} provinces</h2>
  <p class="panel-sub">Population in millions, 2020 census. The six largest provinces of the group are shown.</p>
  ${rankBars(peers, { title: `Largest provinces of ${p.island} by population` })}
  ${sourceLine('BPS Population Census 2020')}
</section>`;
}

export function aboutPage() {
  return `
<section class="page-head">
  <p class="hero-eyebrow">About &amp; sources</p>
  <h1>Where these numbers come from</h1>
  <p class="hero-lede">Every figure on this site is published by an official statistical agency or a recognised survey, and is labelled with its source and year where it appears. Nothing is estimated by this site and nothing is fetched live — the numbers are the published ones, frozen in the site's own files so the page works offline.</p>
</section>
<section class="panel">
  <h2>Sources</h2>
  <div class="facts">${sources.map((s) => `<article class="fact"><p class="fact-label">${esc(s.name)}</p><p class="fact-note">${esc(s.what)}</p></article>`).join('')}</div>
</section>
<section class="panel">
  <h2>How to read this site</h2>
  ${readingNotes.map((n) => `<p class="note-line">${esc(n)}</p>`).join('')}
</section>`;
}

export function missingPage() {
  return `<section class="page-head"><h1>Page not found</h1>
<p class="hero-lede">There is no page at this address. Try the <a href="#/">overview</a>, the <a href="#/economy">economy</a>, <a href="#/people">people &amp; society</a> or the <a href="#/provinces">province table</a>.</p></section>`;
}
