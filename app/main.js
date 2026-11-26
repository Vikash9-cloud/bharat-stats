// BharatStats router and controls: hash routes for every section, the sortable and
// searchable states table, the GDP year selector, the statistic search, and the
// chart drawing after each render. window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to capture.

import {
  STATES, POPULATION_SERIES, GDP_SERIES, SECTORS, STAT_INDEX, SOURCES,
} from './data.js';
import { drawBarChart, drawLineChart, drawDonut } from './charts.js';
import {
  overviewPage, populationPage, economyPage, healthPage, educationPage,
  statesPage, searchPage, sourcesPage, notFoundPage,
} from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('[data-route]'));
const headerSearch = document.getElementById('header-search');

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-IN');
const densityOf = (s) => Math.round(s.pop / s.area);

// --- states table ----------------------------------------------------------
let stateSort = { key: 'pop', dir: -1 };
let stateQuery = '';
let stateTop10 = false;

function stateRows() {
  let rows = STATES.map((s) => ({ ...s, density: densityOf(s) }));
  if (stateTop10) rows = rows.slice().sort((a, b) => b.pop - a.pop).slice(0, 10);
  if (stateQuery) {
    const q = stateQuery.toLowerCase();
    rows = rows.filter((s) => s.name.toLowerCase().includes(q));
  }
  const dir = stateSort.dir;
  rows.sort((a, b) => {
    const x = a[stateSort.key];
    const y = b[stateSort.key];
    return (x < y ? -1 : x > y ? 1 : 0) * dir;
  });
  return rows;
}

function renderStatesTable() {
  const body = document.getElementById('states-body');
  const count = document.getElementById('state-count');
  if (!body) return;
  const rows = stateRows();
  body.innerHTML = rows
    .map(
      (s) => `<tr><td>${escapeHtml(s.name)}</td><td>${fmt(s.pop)}</td>
        <td>${fmt(s.area)}</td><td>${fmt(s.density)}</td></tr>`,
    )
    .join('');
  count.textContent = rows.length === 0
    ? 'No state matches that search.'
    : `Showing ${rows.length} of ${STATES.length} states & Union Territories.`;
  document.querySelectorAll('#states-table [data-sort]').forEach((btn) => {
    const active = btn.dataset.sort === stateSort.key;
    btn.textContent = btn.dataset.sort === 'name' ? 'State / UT'
      : btn.dataset.sort === 'pop' ? 'Population, 2011'
      : btn.dataset.sort === 'area' ? 'Area, km²' : 'Density / km²';
    if (active) btn.textContent += stateSort.dir === 1 ? ' ▲' : ' ▼';
  });
}

function wireStatesPage() {
  const search = document.getElementById('state-search');
  const top10 = document.getElementById('state-top10');
  if (search) search.addEventListener('input', () => { stateQuery = search.value.trim(); renderStatesTable(); });
  if (top10) top10.addEventListener('change', () => { stateTop10 = top10.checked; renderStatesTable(); });
  document.querySelectorAll('#states-table [data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (stateSort.key === key) stateSort.dir *= -1;
      else stateSort = { key, dir: key === 'name' ? 1 : -1 };
      renderStatesTable();
    });
  });
  renderStatesTable();
  const top10States = [...STATES].sort((a, b) => b.pop - a.pop).slice(0, 10)
    .map((s) => ({ name: s.name.replace(' and ', ' & '), popM: Math.round(s.pop / 1e6) }));
  const canvas = document.getElementById('chart-top-states');
  if (canvas) drawBarChart(canvas, top10States, 'popM', 'name', 'millions');
}

// --- GDP year selector ------------------------------------------------------
function wireEconomyPage() {
  const select = document.getElementById('gdp-year');
  const result = document.getElementById('gdp-result');
  if (!select) return;
  select.innerHTML = GDP_SERIES.map((d) => `<option value="${d.year}">${d.year}</option>`).join('');
  const show = () => {
    const d = GDP_SERIES.find((x) => String(x.year) === select.value) || GDP_SERIES[GDP_SERIES.length - 1];
    const perCapita = Math.round((d.gdp * 1000) / d.pop);
    result.textContent = `In ${d.year}: GDP $${fmt(d.gdp)}bn · population ${fmt(d.pop)}m · GDP per person about $${fmt(perCapita)} (IMF / UN, approx.).`;
  };
  select.value = '2024';
  select.addEventListener('change', show);
  show();
  const canvas = document.getElementById('chart-gdp');
  if (canvas) drawBarChart(canvas, GDP_SERIES, 'gdp', 'year', '$bn');
  const donut = document.getElementById('chart-sectors');
  if (donut) drawDonut(donut, SECTORS);
}

// --- statistic search -------------------------------------------------------
function searchResults(query) {
  const q = query.trim().toLowerCase();
  if (!q) return STAT_INDEX;
  return STAT_INDEX.filter((s) => s.q.toLowerCase().includes(q) || s.a.toLowerCase().includes(q));
}

function renderSearchResults(query) {
  const list = document.getElementById('search-results');
  const count = document.getElementById('search-count');
  if (!list) return;
  const rows = searchResults(query);
  list.innerHTML = rows
    .map(
      (s) => `<li><a href="${s.route}"><strong>${escapeHtml(s.q)}</strong>
        <span class="answer">${escapeHtml(s.a)}</span>
        <span class="src">Source: ${escapeHtml(s.source)}</span></a></li>`,
    )
    .join('');
  count.textContent = query.trim()
    ? `${rows.length} result${rows.length === 1 ? '' : 's'} for “${query.trim()}”.`
    : `All ${rows.length} statistics — type to narrow them down.`;
}

function wireSearchPage(initialQuery) {
  const input = document.getElementById('stat-search');
  if (input) {
    input.value = initialQuery;
    input.addEventListener('input', () => renderSearchResults(input.value));
  }
  renderSearchResults(initialQuery);
}

// --- router -----------------------------------------------------------------
const ROUTES = {
  '/': { page: overviewPage, after: () => {
    const c = document.getElementById('chart-population');
    if (c) drawBarChart(c, POPULATION_SERIES, 'pop', 'year', 'millions');
  } },
  '/population': { page: populationPage, after: () => {
    const c = document.getElementById('chart-population-line');
    if (c) drawLineChart(c, POPULATION_SERIES, 'pop', 'year', 'millions');
  } },
  '/economy': { page: economyPage, after: wireEconomyPage },
  '/health': { page: healthPage, after: () => {} },
  '/education': { page: educationPage, after: () => {
    const c = document.getElementById('chart-literacy');
    if (c) drawBarChart(c, [
      { name: 'All', rate: 77.7 }, { name: 'Men', rate: 84.7 }, { name: 'Women', rate: 70.3 },
    ], 'rate', 'name', '% literate');
  } },
  '/states': { page: statesPage, after: wireStatesPage },
  '/search': { page: searchPage, after: () => {
    const q = new URLSearchParams(location.hash.split('?')[1] || '').get('q') || '';
    wireSearchPage(q);
  } },
  '/sources': { page: sourcesPage, after: () => {
    const list = document.getElementById('sources-list');
    if (list) {
      list.innerHTML = `<ul class="sources">${SOURCES.map(
        (s) => `<li><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.year)})
          <span>${escapeHtml(s.what)}</span></li>`,
      ).join('')}</ul>`;
    }
  } },
};

function currentRoute() {
  const hash = location.hash.split('?')[0];
  return hash.replace(/^#/, '') || '/';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const entry = ROUTES[route] || { page: notFoundPage, after: () => {} };
  app.innerHTML = entry.page();
  navLinks.forEach((a) => {
    const r = a.dataset.route;
    if (r === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  entry.after();
  document.title = `BharatStats — ${route === '/' ? 'India in Numbers' : route.slice(1).replace(/^\w/, (c) => c.toUpperCase())}`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

if (headerSearch) {
  headerSearch.addEventListener('input', () => {
    const q = headerSearch.value.trim();
    location.hash = q ? `#/search?q=${encodeURIComponent(q)}` : '#/search';
  });
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  const route = currentRoute();
  const entry = ROUTES[route];
  if (entry) entry.after();
});
render();
