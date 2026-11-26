// NusaStat views: one render function per page. Each returns HTML into
// #app and wires its own controls. All figures come from data.js.
import {
  YEARS, SERIES, AGE_STRUCTURE_2024, SECTOR_SHARES_2024, TERTIARY_ENROLMENT,
  RENEWABLE_ELECTRICITY, HEALTH, EDUCATION, ENVIRONMENT, PROVINCES,
  LARGEST_PROVINCES, HEADLINES, SOURCES,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart, esc } from './charts.js';

const fmtInt = (v) => Math.round(v).toLocaleString('en-US');
const fmt1 = (v) => Number(v).toFixed(1);

function caption(text) {
  return `<p class="caption">${esc(text)}</p>`;
}

function card(label, value, year, source, note, page) {
  const inner = `<div class="stat-num">${esc(value)}</div>
    <div class="stat-label">${esc(label)}</div>
    <div class="stat-meta">${year} · ${esc(source)}</div>
    ${note ? `<div class="stat-note">${esc(note)}</div>` : ''}`;
  return page
    ? `<a class="stat-card" href="#/${page}">${inner}</a>`
    : `<div class="stat-card">${inner}</div>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${esc(kicker)}</p>
    <h1>${esc(title)}</h1>
    <p class="lede">${esc(intro)}</p>`;
}

function section(title, body) {
  return `<section class="block"><h2>${esc(title)}</h2>${body}</section>`;
}

// ---------- Overview ----------
export function renderOverview() {
  const cards = HEADLINES.map((h) => card(h.label, h.value, h.year, h.source, h.note, h.page)).join('');
  const top5 = LARGEST_PROVINCES.slice(0, 5).map((p) => `
    <tr><td>${esc(p.en)} <span class="id-name">${esc(p.id)}</span></td>
    <td class="num">${fmtInt(p.pop)}</td></tr>`).join('');
  return `
  ${pageHead('Indonesia · 38 provinces · 17,000+ islands',
    'Indonesia in numbers',
    'NusaStat gathers the headline figures for Indonesia — how many people live here, how the economy is doing, how long people live and how much children learn — each with the year it was published and the office that published it.')}
  <div class="stat-grid">${cards}</div>
  ${section('Population growth, 2015–2024', `
    <div class="chart-card">${lineChart({ labels: YEARS.map(String), values: SERIES.population.values.map((v) => v / 1e6), unit: 'million people', decimals: 0 })}</div>
    ${caption('Total population, 2015–2024. ' + SERIES.population.source + '.')}`)}
  <div class="two-col">
    ${section('Largest provinces', `
      <div class="table-wrap">
      <table class="mini-table">
        <thead><tr><th>Province</th><th class="num">Population, mid-2025</th></tr></thead>
        <tbody>${top5}</tbody>
      </table>
      </div>
      <p class="more-link"><a href="#/provinces">See all 38 provinces →</a></p>
      ${caption('Population estimates. ' + SOURCES.bpsProv + '.')}`)}
    ${section('Where to look next', `
      <ul class="link-list">
        <li><a href="#/economy">Economy — GDP, jobs and prices →</a></li>
        <li><a href="#/health">Health — how long Indonesians live →</a></li>
        <li><a href="#/education">Education — literacy and schooling →</a></li>
        <li><a href="#/environment">Environment — forests and emissions →</a></li>
        <li><a href="#/sources">Sources — every dataset, named →</a></li>
      </ul>`)}
  </div>`;
}

// ---------- Population ----------
let popYear = 2024;

export function renderPopulation() {
  const idx = YEARS.indexOf(popYear);
  const pop = SERIES.population.values[idx];
  const prev = idx > 0 ? SERIES.population.values[idx - 1] : pop;
  const growth = ((pop - prev) / prev) * 100;
  const options = YEARS.map((y) => `<option value="${y}"${y === popYear ? ' selected' : ''}>${y}</option>`).join('');
  return `
  ${pageHead('People',
    'Population',
    'Indonesia is home to more than 283 million people spread across some 17,000 islands. Pick a year to see that year’s figures; the charts below show the full decade.')}
  <div class="control-row">
    <label for="pop-year">Year</label>
    <select id="pop-year">${options}</select>
    <span class="control-hint">Figures below update for the year you pick.</span>
  </div>
  <div class="stat-grid" id="pop-year-cards">
    ${card('Total population', fmtInt(pop), popYear, SERIES.population.source, 'Up ' + fmt1(growth) + '% on the previous year.')}
    ${card('Population density', fmt1(SERIES.density.values[idx]) + ' per sq. km', popYear, SERIES.density.source)}
    ${card('Urban share', fmt1(SERIES.urban.values[idx]) + '%', popYear, SERIES.urban.source, 'Share of people living in urban areas.')}
    ${card('Internet users', fmt1(SERIES.internet.values[idx]) + '%', popYear, SERIES.internet.source, 'Share of the population online.')}
  </div>
  ${section('Population trend, 2015–2024', `
    <div class="chart-card">${barChart({ labels: YEARS.map(String), values: SERIES.population.values.map((v) => v / 1e6), unit: 'million people', decimals: 0 })}</div>
    ${caption('Total population by year, in millions. ' + SERIES.population.source + '.')}`)}
  ${section('Age structure, 2024', `
    <div class="chart-card">${hbarChart({ items: AGE_STRUCTURE_2024.map((a) => ({ label: a.group, value: a.value })), unit: '%', decimals: 1 })}</div>
    ${caption('Share of the population in each age group, 2024. ' + SERIES.population.source + '. Two in three Indonesians are of working age (15–64).')}`)}
  ${section('Ten largest provinces', `
    <table class="mini-table">
      <thead><tr><th>Province</th><th class="num">Population, mid-2025</th><th class="num">Share of Indonesia</th></tr></thead>
      <tbody>${LARGEST_PROVINCES.map((p) => `<tr><td>${esc(p.en)} <span class="id-name">${esc(p.id)}</span></td><td class="num">${fmtInt(p.pop)}</td><td class="num">${fmt1((p.pop / SERIES.population.values[9]) * 100)}%</td></tr>`).join('')}</tbody>
    </table>
    ${caption('Population estimates. ' + SOURCES.bpsProv + '. Shares use the 2024 national total of 283.5 million as the denominator.')}`)}`;
}

export function wirePopulation() {
  const sel = document.getElementById('pop-year');
  if (!sel) return;
  sel.addEventListener('change', () => {
    popYear = Number(sel.value);
    const host = document.getElementById('app');
    host.innerHTML = renderPopulation();
    wirePopulation();
  });
}

// ---------- Economy ----------
let econTab = 'gdp';
let econUnit = 'total';

export function renderEconomy() {
  const tabGdp = `<button class="tab${econTab === 'gdp' ? ' active' : ''}" data-tab="gdp" type="button">GDP and growth</button>`;
  const tabPrices = `<button class="tab${econTab === 'prices' ? ' active' : ''}" data-tab="prices" type="button">Prices and jobs</button>`;
  const unitTotal = `<button class="pill${econUnit === 'total' ? ' active' : ''}" data-unit="total" type="button">Total GDP</button>`;
  const unitPc = `<button class="pill${econUnit === 'pc' ? ' active' : ''}" data-unit="pc" type="button">Per capita</button>`;
  let panel = '';
  if (econTab === 'gdp') {
    const series = econUnit === 'total' ? SERIES.gdp : SERIES.gdpPerCapita;
    const values = econUnit === 'total'
      ? series.values
      : series.values;
    panel = `
    <div class="control-row">
      <span class="control-label">Show</span>${unitTotal}${unitPc}
    </div>
    ${section(econUnit === 'total' ? 'GDP, 2015–2024' : 'GDP per capita, 2015–2024', `
      <div class="chart-card">${lineChart({ labels: YEARS.map(String), values, unit: series.unit, decimals: 0 })}</div>
      ${caption(series.label + ', 2015–2024. ' + series.source + '.')}`)}
    <div class="stat-grid">
      ${card('GDP, 2024', 'US$ 1,396 billion', 2024, SERIES.gdp.source, 'Current US dollars.')}
      ${card('GDP per capita, 2024', 'US$ 4,925', 2024, SERIES.gdpPerCapita.source)}
      ${card('GDP growth, 2024', '5.0%', 2024, SERIES.gdpGrowth.source, 'Annual change, constant prices.')}
    </div>
    ${section('GDP growth, 2015–2024', `
      <div class="chart-card">${barChart({ labels: YEARS.map(String), values: SERIES.gdpGrowth.values, unit: '% per year', decimals: 1, color: '#2a7f7a' })}</div>
      ${caption('Annual GDP growth. The 2020 bar is negative: the economy shrank 2.1% in the first pandemic year. ' + SERIES.gdpGrowth.source + '.')}`)}`;
  } else {
    panel = `
    <div class="stat-grid">
      ${card('Inflation, 2024', '2.2%', 2024, SERIES.inflation.source, 'Consumer prices, annual change.')}
      ${card('Unemployment, 2024', '3.3%', 2024, SERIES.unemployment.source, 'Share of the labour force.')}
      ${card('Poverty rate, 2024', '9.0%', 2024, SERIES.poverty.source, 'At the national poverty line.')}
    </div>
    ${section('Inflation, 2015–2024', `
      <div class="chart-card">${lineChart({ labels: YEARS.map(String), values: SERIES.inflation.values, unit: '% per year', decimals: 1, color: '#c96a12' })}</div>
      ${caption('Inflation, consumer prices, annual change. ' + SERIES.inflation.source + '.')}`)}
    ${section('Unemployment, 2015–2024', `
      <div class="chart-card">${lineChart({ labels: YEARS.map(String), values: SERIES.unemployment.values, unit: '% of labour force', decimals: 1, color: '#2a7f7a' })}</div>
      ${caption('Unemployment, total, share of the labour force (modelled ILO estimate). ' + SERIES.unemployment.source + '.')}`)}
    ${section('Poverty rate, 2015–2024', `
      <div class="chart-card">${barChart({ labels: YEARS.map(String), values: SERIES.poverty.values, unit: '% of population', decimals: 1, color: '#8a6d3b' })}</div>
      ${caption('Poverty headcount ratio at national poverty lines. ' + SERIES.poverty.source + '.')}`)}`;
  }
  return `
  ${pageHead('Money',
    'Economy',
    'Indonesia is the largest economy in Southeast Asia. GDP reached US$ 1,396 billion in 2024, growing 5.0% — a pace it has held for most of the last decade outside the pandemic year.')}
  <div class="tabs" role="tablist">${tabGdp}${tabPrices}</div>
  ${panel}
  ${section('What the economy is made of, 2024', `
    <div class="chart-card">${donutChart({ parts: SECTOR_SHARES_2024.map((s) => ({ label: s.sector, value: s.value })) })}</div>
    ${caption('Value added by sector as a share of GDP, 2024. ' + SERIES.gdp.source + '. The three main sectors sum to 95.7%; the rest is net taxes on products.')}`)}`;
}

export function wireEconomy() {
  document.querySelectorAll('[data-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      econTab = b.getAttribute('data-tab');
      const host = document.getElementById('app');
      host.innerHTML = renderEconomy();
      wireEconomy();
    });
  });
  document.querySelectorAll('[data-unit]').forEach((b) => {
    b.addEventListener('click', () => {
      econUnit = b.getAttribute('data-unit');
      const host = document.getElementById('app');
      host.innerHTML = renderEconomy();
      wireEconomy();
    });
  });
}

// ---------- Health ----------
export function renderHealth() {
  return `
  ${pageHead('Wellbeing',
    'Health',
    'Indonesians live 71.3 years on average, and infant deaths have fallen by nearly a third since 2015. Health spending remains low by world standards, at 2.7% of GDP.')}
  <div class="stat-grid">
    ${card('Life expectancy', '71.3 years', 2024, SERIES.lifeExpectancy.source, 'At birth, both sexes.')}
    ${card('Infant mortality', '15.2 per 1,000', 2024, SERIES.infantMortality.source, 'Deaths per 1,000 live births.')}
    ${card('Health spending', HEALTH.healthSpending.value + '% of GDP', HEALTH.healthSpending.year, HEALTH.healthSpending.source)}
    ${card('Hospital beds', HEALTH.hospitalBeds.value + ' per 10,000', HEALTH.hospitalBeds.year, HEALTH.hospitalBeds.source)}
    ${card('Physicians', HEALTH.physicians.value + ' per 1,000', HEALTH.physicians.year, HEALTH.physicians.source)}
  </div>
  ${section('Life expectancy, 2015–2024', `
    <div class="chart-card">${lineChart({ labels: YEARS.map(String), values: SERIES.lifeExpectancy.values, unit: 'years', decimals: 1 })}</div>
    ${caption('Life expectancy at birth. The dip in 2020–2021 is the pandemic; by 2022 it had passed the 2019 level. ' + SERIES.lifeExpectancy.source + '.')}`)}
  ${section('Infant mortality, 2015–2024', `
    <div class="chart-card">${lineChart({ labels: YEARS.map(String), values: SERIES.infantMortality.values, unit: 'per 1,000 live births', decimals: 1, color: '#2a7f7a' })}</div>
    ${caption('Infant mortality rate, deaths per 1,000 live births. ' + SERIES.infantMortality.source + '.')}`)}
  ${section('What Indonesians die of, 2019', `
    <div class="chart-card">${hbarChart({ items: HEALTH.causesOfDeath2019.map((c) => ({ label: c.cause, value: c.value })), unit: '%', decimals: 1, color: '#c96a12' })}</div>
    ${caption('Causes of death as a share of all deaths, 2019. ' + SOURCES.wbWdi2019 + '. Non-communicable diseases — heart disease, stroke, diabetes and cancers — account for more than three in four deaths.')}`)}`;
}

// ---------- Education ----------
export function renderEducation() {
  return `
  ${pageHead('Learning',
    'Education',
    'Nearly every adult Indonesian can read and write, and almost half of young people now reach tertiary education — up from a third in 2015. The average adult has 8.6 years of schooling.')}
  <div class="stat-grid">
    ${card('Adult literacy', EDUCATION.literacy.value + '%', EDUCATION.literacy.year, EDUCATION.literacy.source, 'People aged 15 and above who can read and write.')}
    ${card('Mean years of schooling', EDUCATION.meanYearsSchooling.value + ' years', EDUCATION.meanYearsSchooling.year, EDUCATION.meanYearsSchooling.source, 'Average for adults aged 25 and above.')}
    ${card('Expected years of schooling', EDUCATION.expectedYearsSchooling.value + ' years', EDUCATION.expectedYearsSchooling.year, EDUCATION.expectedYearsSchooling.source, 'Years a child entering school today can expect.')}
    ${card('Primary enrolment', EDUCATION.primaryNet.value + '%', EDUCATION.primaryNet.year, EDUCATION.primaryNet.source, 'Net enrolment, primary level.')}
    ${card('Secondary enrolment', EDUCATION.secondaryNet.value + '%', EDUCATION.secondaryNet.year, EDUCATION.secondaryNet.source, 'Net enrolment, secondary level.')}
    ${card('Tertiary enrolment', '44.9%', 2023, TERTIARY_ENROLMENT.source, 'Gross enrolment, tertiary level.')}
  </div>
  ${section('Tertiary enrolment, 2015–2023', `
    <div class="chart-card">${lineChart({ labels: TERTIARY_ENROLMENT.years.map(String), values: TERTIARY_ENROLMENT.values, unit: TERTIARY_ENROLMENT.unit, decimals: 1, color: '#c96a12' })}</div>
    ${caption('School enrolment, tertiary, gross. ' + TERTIARY_ENROLMENT.source + '. The share of the tertiary-age population enrolled rose every year in the series.')}`)}
  ${section('Enrolment by level', `
    <div class="table-wrap">
    <table class="mini-table">
      <thead><tr><th>Level</th><th class="num">Enrolment</th><th class="num">Year</th><th>Measure</th></tr></thead>
      <tbody>
        <tr><td>Primary</td><td class="num">93.5%</td><td class="num">2018</td><td>Net enrolment</td></tr>
        <tr><td>Secondary</td><td class="num">78.7%</td><td class="num">2018</td><td>Net enrolment</td></tr>
        <tr><td>Tertiary</td><td class="num">44.9%</td><td class="num">2023</td><td>Gross enrolment</td></tr>
      </tbody>
    </table>
    </div>
    ${caption('Enrolment rates. ' + EDUCATION.primaryNet.source + ' for primary and secondary; ' + TERTIARY_ENROLMENT.source + ' for tertiary. Net enrolment counts children of the official age for the level; gross enrolment counts all enrolled students.')}`)}`;
}

// ---------- Environment ----------
export function renderEnvironment() {
  return `
  ${pageHead('Nature',
    'Environment',
    'Half of Indonesia’s land is forest, and 12% of its land is protected. Emissions per person have risen as the economy grew, while renewable sources supply about a sixth of electricity.')}
  <div class="stat-grid">
    ${card('Forest area', fmt1(SERIES.forest.values[9]) + '% of land', 2024, SERIES.forest.source)}
    ${card('CO2 per person', fmt1(SERIES.co2PerCapita.values[9]) + ' tonnes', 2024, SERIES.co2PerCapita.source, 'Excluding land use change and forestry.')}
    ${card('Renewable electricity', '15.5%', 2021, RENEWABLE_ELECTRICITY.source, 'Share of total electricity output.')}
    ${card('Protected land', ENVIRONMENT.protectedLand.value + '%', ENVIRONMENT.protectedLand.year, ENVIRONMENT.protectedLand.source, 'Terrestrial protected areas, share of total land.')}
  </div>
  ${section('Forest area, 2015–2024', `
    <div class="chart-card">${barChart({ labels: YEARS.map(String), values: SERIES.forest.values, unit: '% of land area', decimals: 1, color: '#2e7d5b' })}</div>
    ${caption('Forest area as a share of land area. ' + SERIES.forest.source + '. The share has held near 51% across the decade.')}`)}
  ${section('CO2 emissions per person, 2015–2024', `
    <div class="chart-card">${lineChart({ labels: YEARS.map(String), values: SERIES.co2PerCapita.values, unit: 'tonnes per person', decimals: 2, color: '#c96a12' })}</div>
    ${caption('Carbon dioxide emissions per capita, excluding land use, land-use change and forestry. ' + SERIES.co2PerCapita.source + '.')}`)}
  ${section('Renewable electricity, 2015–2021', `
    <div class="chart-card">${lineChart({ labels: RENEWABLE_ELECTRICITY.years.map(String), values: RENEWABLE_ELECTRICITY.values, unit: RENEWABLE_ELECTRICITY.unit, decimals: 1, color: '#2a7f7a' })}</div>
    ${caption('Renewable electricity output as a share of total electricity output. ' + RENEWABLE_ELECTRICITY.source + '. The latest published year is 2021.')}`)}`;
}

// ---------- Provinces ----------
let provQuery = '';
let provSortKey = 'pop';
let provSortDir = -1;

function provRows(rows) {
  return rows.map((p) => `<tr>
    <td>${esc(p.en)} <span class="id-name">${esc(p.id)}</span></td>
    <td class="num">${fmtInt(p.area)}</td>
    <td class="num">${fmtInt(p.pop)}</td>
    <td class="num">${fmtInt(p.density)}</td>
    <td class="num">${fmtInt(p.grdpPc)}</td>
  </tr>`).join('');
}

function filteredProvinces() {
  const q = provQuery.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.en.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
  const dir = provSortDir;
  rows = [...rows].sort((a, b) => {
    const av = a[provSortKey];
    const bv = b[provSortKey];
    if (typeof av === 'string') return dir * av.localeCompare(bv);
    return dir * (av - bv);
  });
  return rows;
}

function sortArrow(key) {
  if (provSortKey !== key) return '';
  return provSortDir === 1 ? ' ▲' : ' ▼';
}

export function renderProvinces() {
  const rows = filteredProvinces();
  const th = (key, label) => `<th data-sort="${key}" tabindex="0" role="button" aria-sort="${provSortKey === key ? (provSortDir === 1 ? 'ascending' : 'descending') : 'none'}">${esc(label)}${sortArrow(key)}</th>`;
  return `
  ${pageHead('38 provinces',
    'Provinces',
    'All 38 provinces, from Aceh to Papua. Search by name in English or Indonesian, or tap a column heading to sort. Population is the mid-2025 estimate; GRDP per capita is 2024.')}
  <div class="control-row">
    <label for="prov-search">Search provinces</label>
    <input id="prov-search" type="search" placeholder="Type a province name…" value="${esc(provQuery)}" autocomplete="off">
    <span class="control-hint" id="prov-count">${rows.length} of 38 provinces shown</span>
  </div>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr>
        ${th('en', 'Province')}
        ${th('area', 'Area (sq. km)')}
        ${th('pop', 'Population')}
        ${th('density', 'Density (per sq. km)')}
        ${th('grdpPc', 'GRDP per capita (thousand Rp)')}
      </tr></thead>
      <tbody id="prov-body">${provRows(rows)}</tbody>
    </table>
  </div>
  <p class="caption">Population and area: ${SOURCES.bpsProv}. GRDP per capita: ${SOURCES.bpsGrdp}. Density is people per square kilometre of land. GRDP per capita is gross regional domestic product per person at current prices.</p>`;
}

function refreshProvTable() {
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  if (!body) return;
  const rows = filteredProvinces();
  body.innerHTML = rows.length
    ? provRows(rows)
    : '<tr><td colspan="5">No province matches that search.</td></tr>';
  if (count) count.textContent = `${rows.length} of 38 provinces shown`;
}

export function wireProvinces() {
  const input = document.getElementById('prov-search');
  if (input) {
    input.addEventListener('input', () => {
      provQuery = input.value;
      refreshProvTable();
    });
  }
  document.querySelectorAll('[data-sort]').forEach((thEl) => {
    const apply = () => {
      const key = thEl.getAttribute('data-sort');
      if (provSortKey === key) {
        provSortDir = -provSortDir;
      } else {
        provSortKey = key;
        provSortDir = key === 'en' ? 1 : -1;
      }
      const host = document.getElementById('app');
      host.innerHTML = renderProvinces();
      wireProvinces();
      const again = document.getElementById('prov-search');
      if (again) again.focus();
    };
    thEl.addEventListener('click', apply);
    thEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apply(); }
    });
  });
}

// ---------- Sources ----------
const DATASETS = [
  { publisher: 'World Bank', dataset: 'World Development Indicators — total population, GDP, GDP per capita, GDP growth, inflation, unemployment, poverty, life expectancy, infant mortality, internet use, urban share, density, forest area', year: 2024 },
  { publisher: 'World Bank', dataset: 'World Development Indicators — health expenditure, hospital beds, physicians, tertiary enrolment', year: 2023 },
  { publisher: 'World Bank', dataset: 'World Development Indicators — renewable electricity output', year: 2021 },
  { publisher: 'World Bank', dataset: 'World Development Indicators — adult literacy', year: 2020 },
  { publisher: 'World Bank', dataset: 'World Development Indicators — causes of death by group', year: 2019 },
  { publisher: 'World Bank', dataset: 'World Development Indicators — primary and secondary net enrolment', year: 2018 },
  { publisher: 'World Bank', dataset: 'World Development Indicators — CO2 emissions per capita, excluding land use change and forestry', year: 2024 },
  { publisher: 'UNDP', dataset: 'Human Development Report 2023–24 — mean and expected years of schooling', year: 2022 },
  { publisher: 'Statistics Indonesia (BPS)', dataset: 'Provincial population estimates, mid-year', year: 2025 },
  { publisher: 'Statistics Indonesia (BPS)', dataset: 'GRDP per capita by province, current prices', year: 2024 },
];

export function renderSources() {
  return `
  ${pageHead('Where the numbers come from',
    'Sources',
    'Every figure on this site is shown as its publisher published it, with the year beside it. Nothing is modelled or estimated by NusaStat itself.')}
  <div class="table-wrap">
  <table class="mini-table sources-table">
    <thead><tr><th>Publisher</th><th>Dataset</th><th class="num">Year</th></tr></thead>
    <tbody>${DATASETS.map((d) => `<tr><td>${esc(d.publisher)}</td><td>${esc(d.dataset)}</td><td class="num">${d.year}</td></tr>`).join('')}</tbody>
  </table>
  </div>
  <div class="note-box">
    <h2>A note on years</h2>
    <p>Publishers release figures on different schedules, so the latest year differs by dataset: most World Bank series run to 2024, while renewable electricity stops at 2021 and adult literacy at 2020. Where a series ends earlier we say so on the page. Provincial populations are the mid-2025 estimates from Statistics Indonesia (BPS); provincial GRDP per capita is BPS 2024.</p>
    <p>Figures are rounded for display — populations to the nearest person in tables and to one decimal in millions in charts; percentages to one decimal. The underlying values are those published by the sources above.</p>
  </div>`;
}
