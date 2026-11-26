// NusaStat router: hash routes, one per page. No network calls anywhere;
// the site is fully static and self-contained.
import {
  renderOverview, renderPopulation, wirePopulation,
  renderEconomy, wireEconomy, renderHealth, renderEducation,
  renderEnvironment, renderProvinces, wireProvinces, renderSources,
} from './views.js';

const ROUTES = {
  '/': { title: 'Indonesia in numbers', render: renderOverview },
  '/population': { title: 'Population', render: renderPopulation, wire: wirePopulation },
  '/economy': { title: 'Economy', render: renderEconomy, wire: wireEconomy },
  '/health': { title: 'Health', render: renderHealth },
  '/education': { title: 'Education', render: renderEducation },
  '/environment': { title: 'Environment', render: renderEnvironment },
  '/provinces': { title: 'Provinces', render: renderProvinces, wire: wireProvinces },
  '/sources': { title: 'Sources', render: renderSources },
};

const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/environment', 'Environment'],
  ['#/provinces', 'Provinces'],
  ['#/sources', 'Sources'],
];

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  const page = ROUTES[path] || ROUTES['/'];
  const host = document.getElementById('app');
  host.innerHTML = page.render();
  if (page.wire) page.wire();
  document.title = `${page.title} — NusaStat, Statistik Indonesia dalam Angka`;
  document.querySelectorAll('.nav-link').forEach((a) => {
    const href = a.getAttribute('href');
    const active = href === `#${path}` || (path === '/' && href === '#/');
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

const nav = document.getElementById('main-nav');
if (nav) {
  nav.innerHTML = NAV.map(([href, label]) => `<a class="nav-link" href="${href}">${label}</a>`).join('');
}

window.addEventListener('hashchange', route);
route();
