// Page templates for BharatStats. Each route returns the HTML for one section; the
// router in main.js puts it on screen and draws the charts named here.

import { OVERVIEW, POPULATION_FACTS, ECONOMY_FACTS, HEALTH_FACTS, EDUCATION_FACTS, SECTORS } from './data.js';

function kpiCards(items) {
  return `<div class="kpis">${items
    .map(
      (k) => `<article class="kpi"><p class="kpi-value">${k.value}</p>
        <p class="kpi-label">${k.label}</p>
        <p class="kpi-source">${k.note} · ${k.source}</p></article>`,
    )
    .join('')}</div>`;
}

function factGrid(items) {
  return `<div class="facts">${items
    .map(
      (f) => `<article class="fact"><p class="fact-value">${f.value}</p>
        <p class="fact-label">${f.label}</p>
        <p class="fact-source">${f.note} · ${f.source}</p></article>`,
    )
    .join('')}</div>`;
}

function sourceNote(text) {
  return `<p class="source-note">${text}</p>`;
}

export function overviewPage() {
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · India · Updated 26 November 2026</p>
    <h1>India in numbers</h1>
    <p class="lede">The headline figures for the world&rsquo;s most populous country — population,
    economy, health and education — each with its source and year, and every state
    and Union Territory in one sortable table.</p>
    <p class="hero-links"><a class="button" href="#/states">Explore all 36 states &amp; UTs</a>
    <a class="button ghost" href="#/search">Find a statistic</a></p>
  </section>
  ${kpiCards(OVERVIEW)}
  <section class="panel">
    <h2>Population growth, 1951–2024</h2>
    <p>India&rsquo;s population quadrupled in seven decades. The 2024 figure is a United
    Nations estimate; the rest are census counts.</p>
    <canvas id="chart-population" data-height="280" role="img" aria-label="Bar chart of India population by census year, 1951 to 2024"></canvas>
    ${sourceNote('Source: Census of India 1951–2011; UN World Population Prospects 2024 (estimate). Figures in millions.')}
  </section>
  <section class="panel">
    <h2>Where to look next</h2>
    <ul class="link-cards">
      <li><a href="#/economy"><strong>Economy</strong><span>GDP, growth, jobs and trade</span></a></li>
      <li><a href="#/health"><strong>Health</strong><span>Life expectancy and mortality</span></a></li>
      <li><a href="#/education"><strong>Education</strong><span>Literacy and enrolment</span></a></li>
      <li><a href="#/sources"><strong>Sources &amp; notes</strong><span>Where every figure comes from</span></a></li>
    </ul>
  </section>`;
}

export function populationPage() {
  return `
  <h1>Population</h1>
  <p class="lede">India passed China as the world&rsquo;s most populous country in 2023, according to
  the United Nations. Growth has slowed every decade since the 1970s.</p>
  <section class="panel">
    <h2>Population by census, 1951–2024</h2>
    <canvas id="chart-population-line" data-height="280" role="img" aria-label="Line chart of India population by census year, 1951 to 2024"></canvas>
    ${sourceNote('Source: Census of India 1951–2011; UN World Population Prospects 2024 (2024 estimate). Millions.')}
  </section>
  ${factGrid(POPULATION_FACTS)}
  <section class="panel">
    <h2>Reading the numbers</h2>
    <p>Density is people per square kilometre of land. The 2024 density of about 441 is
    derived from the UN population estimate and the official land area of 3,287,263 km².
    The sex ratio counts females per 1,000 males at the 2011 Census.</p>
    <p><a href="#/states">See the population of every state &amp; UT &rarr;</a></p>
  </section>`;
}

export function economyPage() {
  return `
  <h1>Economy</h1>
  <p class="lede">India is the world&rsquo;s fifth-largest economy in nominal terms, and the
  fastest-growing large economy of recent years.</p>
  <section class="panel">
    <h2>Nominal GDP, 2010–2024</h2>
    <p>Pick a year to see the figure and the GDP per person derived from it.</p>
    <div class="controls">
      <label for="gdp-year">Year</label>
      <select id="gdp-year" name="gdp-year"></select>
      <p class="year-result" id="gdp-result" aria-live="polite"></p>
    </div>
    <canvas id="chart-gdp" data-height="280" role="img" aria-label="Bar chart of India nominal GDP in billion dollars, 2010 to 2024"></canvas>
    ${sourceNote('Source: IMF World Economic Outlook. Billion US dollars, approx. GDP per person is GDP divided by the UN population estimate for that year.')}
  </section>
  <section class="panel">
    <h2>What the economy is made of</h2>
    <canvas id="chart-sectors" data-height="150" role="img" aria-label="Donut chart of shares of gross value added: services 55 percent, industry 28 percent, agriculture 17 percent"></canvas>
    ${sourceNote('Source: Ministry of Statistics and Programme Implementation, shares of gross value added, 2023–24, approx.')}
  </section>
  ${factGrid(ECONOMY_FACTS)}`;
}

export function healthPage() {
  return `
  <h1>Health</h1>
  <p class="lede">Life expectancy has risen by more than a decade since 1990, and infant and
  maternal mortality have fallen by more than half — but both remain above the
  levels of richer countries.</p>
  ${factGrid(HEALTH_FACTS)}
  <section class="panel">
    <h2>How to read mortality figures</h2>
    <p>The infant mortality rate counts deaths before age one per 1,000 live births; the
    maternal mortality ratio counts maternal deaths per 100,000 live births. Both come
    from the Sample Registration System, India&rsquo;s large official household survey.</p>
    ${sourceNote('Sources: UN World Population Prospects (life expectancy, 2023); Sample Registration System (2020; maternal 2018–20); National Family Health Survey-5 (2019–21).')}
  </section>`;
}

export function educationPage() {
  return `
  <h1>Education</h1>
  <p class="lede">About four in five Indians aged seven and over can read and write. The gap
  between men and women has narrowed but is still wide: 84.7% of men and 70.3% of
  women were literate in 2017–18.</p>
  ${factGrid(EDUCATION_FACTS)}
  <section class="panel">
    <h2>Literacy by sex, 2017–18</h2>
    <canvas id="chart-literacy" data-height="220" role="img" aria-label="Bar chart of literacy rates: all 77.7 percent, men 84.7 percent, women 70.3 percent"></canvas>
    ${sourceNote('Source: National Statistical Office, National Sample Survey, 2017–18. Literacy is for age 7 and over.')}
  </section>`;
}

export function statesPage() {
  return `
  <h1>States &amp; Union Territories</h1>
  <p class="lede">All 28 states and 8 Union Territories, with their 2011 Census population and land
  area. Density is population divided by area. Sort any column, or type to filter.</p>
  <div class="controls">
    <label for="state-search">Search states</label>
    <input id="state-search" type="search" placeholder="Type a state name, e.g. Kerala" autocomplete="off">
    <label class="check"><input id="state-top10" type="checkbox"> Top 10 by population only</label>
  </div>
  <p class="table-meta" id="state-count" aria-live="polite"></p>
  <div class="table-wrap">
  <table id="states-table">
    <thead><tr>
      <th><button type="button" data-sort="name">State / UT</button></th>
      <th><button type="button" data-sort="pop">Population, 2011</button></th>
      <th><button type="button" data-sort="area">Area, km²</button></th>
      <th><button type="button" data-sort="density">Density / km²</button></th>
    </tr></thead>
    <tbody id="states-body"></tbody>
  </table>
  </div>
  ${sourceNote('Source: Census of India 2011 (population); official land areas. Andhra Pradesh and Telangana use their 2011 populations within the then undivided state; Jammu &amp; Kashmir is the 2011 figure for the erstwhile state and Ladakh is listed separately.')}
  <section class="panel">
    <h2>Largest states by population, 2011</h2>
    <canvas id="chart-top-states" data-height="280" role="img" aria-label="Bar chart of the ten most populous states, 2011 Census"></canvas>
    ${sourceNote('Source: Census of India 2011. Millions.')}
  </section>`;
}

export function searchPage() {
  return `
  <h1>Find a statistic</h1>
  <p class="lede">Ask in plain words — for example &ldquo;GDP&rdquo;, &ldquo;literacy&rdquo; or
  &ldquo;population of Kerala&rdquo; — and get the figure, its source and year, and the page
  that explains it.</p>
  <div class="controls">
    <label for="stat-search">Search all statistics</label>
    <input id="stat-search" type="search" placeholder="Try: GDP, literacy, infant mortality" autocomplete="off">
  </div>
  <p class="table-meta" id="search-count" aria-live="polite"></p>
  <ul class="results" id="search-results"></ul>`;
}

export function sourcesPage() {
  return `
  <h1>Sources &amp; notes</h1>
  <p class="lede">Every figure on this site names its source and year where it appears. This page
  lists them all in one place, with what each one was used for.</p>
  <div id="sources-list"></div>
  <section class="panel">
    <h2>Notes on the figures</h2>
    <ul>
      <li>Figures marked &ldquo;approx.&rdquo; are rounded estimates, usually from the UN or IMF.</li>
      <li>State populations are from the 2011 Census, the latest full census; India&rsquo;s next census has been delayed.</li>
      <li>GDP per person is nominal GDP divided by the population estimate for the same year.</li>
      <li>Density is population divided by land area, computed from the two published columns.</li>
      <li>This site loads nothing from the network: all figures are stored in its own files.</li>
    </ul>
    <p>Compiled 26 November 2026.</p>
  </section>`;
}

export function notFoundPage() {
  return `
  <h1>Page not found</h1>
  <p class="lede">There is no page at this address. Try one of these:</p>
  <ul class="link-cards">
    <li><a href="#/"><strong>Overview</strong><span>India in numbers</span></a></li>
    <li><a href="#/states"><strong>States &amp; UTs</strong><span>All 36, sortable</span></a></li>
    <li><a href="#/search"><strong>Find a statistic</strong><span>Search every figure</span></a></li>
  </ul>`;
}
