// NusaStat data: figures hand-copied from the published sources named
// beside each dataset. Every number below carries its year; nothing here
// is estimated by us. Sources are named in plain text, never as links.

export const SOURCES = {
  wbWdi: 'World Bank, World Development Indicators, 2024',
  wbWdi2023: 'World Bank, World Development Indicators, 2023',
  wbWdi2021: 'World Bank, World Development Indicators, 2021',
  wbWdi2020: 'World Bank, World Development Indicators, 2020',
  wbWdi2019: 'World Bank, World Development Indicators, 2019',
  wbWdi2018: 'World Bank, World Development Indicators, 2018',
  wbGhg: 'World Bank, World Development Indicators (greenhouse gas data), 2024',
  undpHdr: 'UNDP, Human Development Report 2023-24, data for 2022',
  bpsProv: 'Statistics Indonesia (BPS), provincial population estimates, mid-2025',
  bpsGrdp: 'Statistics Indonesia (BPS), GRDP per capita by province, 2024',
};

// Years shared by the annual series.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// One entry per year, in the same order as YEARS.
export const SERIES = {
  population: {
    label: 'Total population',
    unit: 'people',
    source: SOURCES.wbWdi,
    values: [261799249, 264627418, 267346658, 269951846, 272489381, 274814866, 276758053, 278830529, 281190067, 283487931],
  },
  gdp: {
    label: 'GDP, current US dollars',
    unit: 'US$ billion',
    source: SOURCES.wbWdi,
    values: [860.85, 931.88, 1015.62, 1042.27, 1119.10, 1059.05, 1186.51, 1319.10, 1371.17, 1396.30],
  },
  gdpPerCapita: {
    label: 'GDP per capita, current US dollars',
    unit: 'US$',
    source: SOURCES.wbWdi,
    values: [3288, 3521, 3799, 3861, 4107, 3854, 4287, 4731, 4876, 4925],
  },
  gdpGrowth: {
    label: 'GDP growth, annual',
    unit: '%',
    source: SOURCES.wbWdi,
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  },
  inflation: {
    label: 'Inflation, consumer prices, annual',
    unit: '%',
    source: SOURCES.wbWdi,
    values: [6.36, 3.53, 3.81, 3.20, 3.03, 1.92, 1.56, 4.21, 3.67, 2.18],
  },
  unemployment: {
    label: 'Unemployment, share of labour force (modelled ILO estimate)',
    unit: '%',
    source: SOURCES.wbWdi,
    values: [4.51, 4.30, 3.78, 4.39, 3.59, 4.26, 3.83, 3.46, 3.31, 3.30],
  },
  poverty: {
    label: 'Poverty headcount ratio at national poverty lines',
    unit: '% of population',
    source: SOURCES.wbWdi,
    values: [11.2, 10.9, 10.6, 9.8, 9.4, 9.8, 10.1, 9.5, 9.4, 9.0],
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    unit: 'years',
    source: SOURCES.wbWdi,
    values: [69.5, 69.7, 70.0, 70.1, 70.3, 68.8, 67.5, 70.9, 71.1, 71.3],
  },
  infantMortality: {
    label: 'Infant mortality rate',
    unit: 'per 1,000 live births',
    source: SOURCES.wbWdi,
    values: [21.9, 21.0, 20.1, 19.3, 18.5, 17.7, 17.0, 16.3, 15.7, 15.2],
  },
  internet: {
    label: 'Individuals using the internet',
    unit: '% of population',
    source: SOURCES.wbWdi,
    values: [22.1, 25.4, 32.3, 39.9, 47.7, 53.7, 62.1, 66.5, 69.2, 72.8],
  },
  urban: {
    label: 'Urban population',
    unit: '% of total population',
    source: SOURCES.wbWdi,
    values: [53.2, 53.8, 54.5, 55.1, 55.7, 56.3, 56.9, 57.5, 58.1, 58.8],
  },
  density: {
    label: 'Population density',
    unit: 'people per sq. km of land area',
    source: SOURCES.wbWdi,
    values: [139.4, 140.9, 142.4, 143.8, 145.1, 146.4, 146.2, 147.3, 148.6, 149.8],
  },
  forest: {
    label: 'Forest area',
    unit: '% of land area',
    source: SOURCES.wbWdi,
    values: [50.6, 50.7, 50.7, 50.8, 50.8, 50.9, 50.5, 50.6, 50.6, 50.7],
  },
  co2PerCapita: {
    label: 'CO2 emissions per capita, excluding land use change',
    unit: 'tonnes per person',
    source: SOURCES.wbGhg,
    values: [1.96, 1.92, 2.00, 2.21, 2.34, 2.17, 2.25, 2.59, 2.75, 2.87],
  },
};

// Age structure, 2024 (World Bank, World Development Indicators, 2024).
export const AGE_STRUCTURE_2024 = [
  { group: 'Ages 0–14', value: 24.6 },
  { group: 'Ages 15–64', value: 68.1 },
  { group: 'Ages 65 and above', value: 7.3 },
];

// GDP shares by sector, 2024 (World Bank, World Development Indicators, 2024).
// The three shares sum to 95.7%; the remainder is net taxes on products.
export const SECTOR_SHARES_2024 = [
  { sector: 'Agriculture, forestry and fishing', value: 12.6 },
  { sector: 'Industry, including construction', value: 39.3 },
  { sector: 'Services', value: 43.8 },
  { sector: 'Net taxes on products', value: 4.3 },
];

// Tertiary school enrolment, gross, 2015–2023
// (World Bank, World Development Indicators, 2023).
export const TERTIARY_ENROLMENT = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
  values: [32.5, 34.8, 36.0, 36.1, 37.3, 38.2, 40.6, 42.3, 44.9],
  unit: '% gross',
  source: SOURCES.wbWdi2023,
};

// Renewable electricity output, 2015–2021
// (World Bank, World Development Indicators, 2021).
export const RENEWABLE_ELECTRICITY = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021],
  values: [13.6, 15.1, 15.7, 15.6, 14.6, 15.8, 15.5],
  unit: '% of total electricity output',
  source: SOURCES.wbWdi2021,
};

// Health: single-year headline figures.
export const HEALTH = {
  healthSpending: { value: 2.70, unit: '% of GDP', year: 2023, source: SOURCES.wbWdi2023 },
  hospitalBeds: { value: 13.7, unit: 'beds per 10,000 people', year: 2023, source: SOURCES.wbWdi2023 },
  physicians: { value: 0.52, unit: 'physicians per 1,000 people', year: 2023, source: SOURCES.wbWdi2023 },
  // Causes of death, share of all deaths, 2019
  // (World Bank, World Development Indicators, 2019).
  causesOfDeath2019: [
    { cause: 'Non-communicable diseases', value: 77.9 },
    { cause: 'Communicable, maternal, prenatal and nutrition conditions', value: 17.2 },
    { cause: 'Injuries', value: 4.9 },
  ],
};

// Education: single-year headline figures.
export const EDUCATION = {
  literacy: { value: 96.0, unit: '% of people aged 15 and above', year: 2020, source: SOURCES.wbWdi2020 },
  primaryNet: { value: 93.5, unit: '% net enrolment', year: 2018, source: SOURCES.wbWdi2018 },
  secondaryNet: { value: 78.7, unit: '% net enrolment', year: 2018, source: SOURCES.wbWdi2018 },
  meanYearsSchooling: { value: 8.6, unit: 'years', year: 2022, source: SOURCES.undpHdr },
  expectedYearsSchooling: { value: 14.0, unit: 'years', year: 2022, source: SOURCES.undpHdr },
};

// Environment: single-year headline figures.
export const ENVIRONMENT = {
  protectedLand: { value: 12.0, unit: '% of total land area', year: 2024, source: SOURCES.wbWdi },
};

// Provinces: population is the BPS mid-2025 estimate; area in sq. km;
// density in people per sq. km; GRDP per capita is BPS 2024, thousand rupiah.
export const PROVINCES = [
  { en: 'Aceh', id: 'Aceh', area: 56835.02, pop: 5626000, density: 99, grdpPc: 45770 },
  { en: 'North Sumatra', id: 'Sumatera Utara', area: 72437.76, pop: 15785800, density: 218, grdpPc: 78310 },
  { en: 'West Sumatra', id: 'Sumatera Barat', area: 42107.67, pop: 5914300, density: 140, grdpPc: 59549 },
  { en: 'Riau', id: 'Riau', area: 89900.78, pop: 6811200, density: 76, grdpPc: 176385 },
  { en: 'Jambi', id: 'Jambi', area: 49023.04, pop: 3768500, density: 77, grdpPc: 92786 },
  { en: 'South Sumatra', id: 'Sumatera Selatan', area: 86771.92, pop: 8928500, density: 103, grdpPc: 80663 },
  { en: 'Bengkulu', id: 'Bengkulu', area: 20122.21, pop: 2138000, density: 106, grdpPc: 52305 },
  { en: 'Lampung', id: 'Lampung', area: 33570.76, pop: 9522900, density: 284, grdpPc: 55009 },
  { en: 'Bangka Belitung Islands', id: 'Kepulauan Bangka Belitung', area: 16690.23, pop: 1550800, density: 93, grdpPc: 75323 },
  { en: 'Riau Islands', id: 'Kepulauan Riau', area: 8170.38, pop: 2213500, density: 268, grdpPc: 172459 },
  { en: 'Jakarta', id: 'DKI Jakarta', area: 661.53, pop: 10678000, density: 16155, grdpPc: 367687 },
  { en: 'West Java', id: 'Jawa Barat', area: 37053.33, pop: 50759000, density: 1370, grdpPc: 59865 },
  { en: 'Central Java', id: 'Jawa Tengah', area: 34347.43, pop: 38233900, density: 1113, grdpPc: 50824 },
  { en: 'Special Region of Yogyakarta', id: 'Daerah Istimewa Yogyakarta', area: 3170.36, pop: 3781500, density: 1193, grdpPc: 55039 },
  { en: 'East Java', id: 'Jawa Timur', area: 48055.88, pop: 42089300, density: 876, grdpPc: 80856 },
  { en: 'Banten', id: 'Banten', area: 9355.88, pop: 12537400, density: 1341, grdpPc: 74673 },
  { en: 'Bali', id: 'Bali', area: 5582.83, pop: 4461300, density: 798, grdpPc: 72658 },
  { en: 'West Nusa Tenggara', id: 'Nusa Tenggara Barat', area: 19631.99, pop: 5731100, density: 291, grdpPc: 33667 },
  { en: 'East Nusa Tenggara', id: 'Nusa Tenggara Timur', area: 46378.11, pop: 5742600, density: 124, grdpPc: 25837 },
  { en: 'West Kalimantan', id: 'Kalimantan Barat', area: 147018.06, pop: 5766000, density: 39, grdpPc: 56984 },
  { en: 'Central Kalimantan', id: 'Kalimantan Tengah', area: 153430.36, pop: 2845000, density: 19, grdpPc: 84730 },
  { en: 'South Kalimantan', id: 'Kalimantan Selatan', area: 37125.43, pop: 4323300, density: 116, grdpPc: 70577 },
  { en: 'East Kalimantan', id: 'Kalimantan Timur', area: 126951.76, pop: 4267600, density: 34, grdpPc: 208331 },
  { en: 'North Kalimantan', id: 'Kalimantan Utara', area: 69900.89, pop: 749400, density: 11, grdpPc: 208210 },
  { en: 'North Sulawesi', id: 'Sulawesi Utara', area: 14488.43, pop: 2721400, density: 188, grdpPc: 75235 },
  { en: 'Central Sulawesi', id: 'Sulawesi Tengah', area: 61496.98, pop: 3156100, density: 51, grdpPc: 131643 },
  { en: 'South Sulawesi', id: 'Sulawesi Selatan', area: 45323.98, pop: 9563100, density: 211, grdpPc: 78748 },
  { en: 'Southeast Sulawesi', id: 'Sulawesi Tenggara', area: 36139.30, pop: 2836700, density: 78, grdpPc: 72031 },
  { en: 'Gorontalo', id: 'Gorontalo', area: 12024.98, pop: 1242200, density: 103, grdpPc: 47477 },
  { en: 'West Sulawesi', id: 'Sulawesi Barat', area: 16590.67, pop: 1525300, density: 92, grdpPc: 46654 },
  { en: 'Maluku', id: 'Maluku', area: 46133.83, pop: 1970600, density: 43, grdpPc: 33652 },
  { en: 'North Maluku', id: 'Maluku Utara', area: 31465.98, pop: 1373800, density: 42, grdpPc: 97262 },
  { en: 'West Papua', id: 'Papua Barat', area: 81383.32, pop: 1073600, density: 13, grdpPc: 139213 },
  { en: 'Southwest Papua', id: 'Papua Barat Daya', area: 60308.59, pop: 587600, density: 10, grdpPc: 61624 },
  { en: 'South Papua', id: 'Papua Selatan', area: 117858.97, pop: 549700, density: 5, grdpPc: 64928 },
  { en: 'Central Papua', id: 'Papua Tengah', area: 61079.59, pop: 1492300, density: 24, grdpPc: 107566 },
  { en: 'Highland Papua', id: 'Papua Pegunungan', area: 52508.66, pop: 1484900, density: 29, grdpPc: 19111 },
  { en: 'Papua', id: 'Papua', area: 39103.06, pop: 636400, density: 16, grdpPc: 84305 },
];

// Headline cards for the Overview page: value, year and source each.
export const HEADLINES = [
  { label: 'Population', value: '283.5 million', year: 2024, source: SOURCES.wbWdi, page: 'population', note: 'Fourth most populous country in the world.' },
  { label: 'GDP', value: 'US$ 1,396 billion', year: 2024, source: SOURCES.wbWdi, page: 'economy', note: 'Grew 5.0% over the previous year.' },
  { label: 'GDP per capita', value: 'US$ 4,925', year: 2024, source: SOURCES.wbWdi, page: 'economy', note: 'Up from US$ 3,288 in 2015.' },
  { label: 'Life expectancy', value: '71.3 years', year: 2024, source: SOURCES.wbWdi, page: 'health', note: 'Recovered past its pre-pandemic level.' },
  { label: 'Unemployment', value: '3.3%', year: 2024, source: SOURCES.wbWdi, page: 'economy', note: 'Share of the total labour force.' },
  { label: 'Poverty rate', value: '9.0%', year: 2024, source: SOURCES.wbWdi, page: 'economy', note: 'At the national poverty line.' },
  { label: 'Inflation', value: '2.2%', year: 2024, source: SOURCES.wbWdi, page: 'economy', note: 'Consumer prices, annual change.' },
  { label: 'Internet users', value: '72.8%', year: 2024, source: SOURCES.wbWdi, page: 'population', note: 'Share of the population online.' },
];

// Largest provinces by population, for the Population page.
export const LARGEST_PROVINCES = [...PROVINCES]
  .sort((a, b) => b.pop - a.pop)
  .slice(0, 10);
