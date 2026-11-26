// Nusantara in Numbers — all content for the site lives in this file.
// Every figure carries the source and year it comes from, shown on the page
// next to the number. Sources: BPS (Statistics Indonesia), the World Bank,
// Bank Indonesia, APJII and the Ministry of Home Affairs. No figure is
// fetched at run time; the site works fully offline from this file.

export const country = {
  name: 'Indonesia',
  siteName: 'Nusantara in Numbers',
  tagline: 'The Republic of Indonesia, measured: people, economy and 38 provinces.',
  capital: 'Jakarta',
  landAreaKm2: 1904569,
  islands: '17,000+',
  languages: '700+',
  timeZones: 3,
};

// Headline indicators for the overview page. value is display text so the
// page never has to guess a format; delta is a short honest note.
export const headlines = [
  { label: 'Population', value: '281.6 million', note: 'Mid-2024 estimate', source: 'BPS, 2024' },
  { label: 'GDP (nominal)', value: 'US$1.40 trillion', note: 'Fourth largest economy in Asia', source: 'World Bank, 2024' },
  { label: 'GDP per person', value: 'US$4,981', note: 'Current US dollars', source: 'World Bank, 2024' },
  { label: 'Economic growth', value: '5.03%', note: 'Real GDP growth, full year', source: 'BPS, 2024' },
  { label: 'Inflation', value: '1.57%', note: 'December, year on year', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.91%', note: 'Open unemployment rate, August', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '8.57%', note: 'Share below the national poverty line, September', source: 'BPS, 2024' },
  { label: 'Life expectancy', value: '71.7 years', note: 'At birth, both sexes', source: 'World Bank, 2023' },
];

// Population at each census and official mid-year estimates, millions.
export const populationSeries = {
  title: 'Population, 1961 to 2024',
  unit: 'million people',
  source: 'BPS censuses 1961–2020; BPS mid-year estimate 2024',
  points: [
    { year: 1961, value: 87.8 },
    { year: 1971, value: 119.2 },
    { year: 1980, value: 147.5 },
    { year: 1990, value: 179.4 },
    { year: 2000, value: 206.3 },
    { year: 2010, value: 237.6 },
    { year: 2015, value: 255.5 },
    { year: 2020, value: 270.2 },
    { year: 2024, value: 281.6 },
  ],
};

// Real GDP growth, percent per year.
export const gdpGrowthSeries = {
  title: 'Real GDP growth, 2015 to 2024',
  unit: '% per year',
  source: 'BPS, national accounts',
  points: [
    { year: 2015, value: 4.88 },
    { year: 2016, value: 5.03 },
    { year: 2017, value: 5.07 },
    { year: 2018, value: 5.17 },
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
};

// Inflation, December year-on-year, percent.
export const inflationSeries = {
  title: 'Inflation, December year on year, 2015 to 2024',
  unit: '% per year',
  source: 'BPS, consumer price index',
  points: [
    { year: 2015, value: 3.35 },
    { year: 2016, value: 3.02 },
    { year: 2017, value: 3.61 },
    { year: 2018, value: 3.13 },
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
};

// GDP by industry, share of GDP at current prices, 2024.
export const gdpSectors = {
  title: 'What the economy is made of, 2024',
  source: 'BPS, GDP by industry at current prices, 2024',
  parts: [
    { label: 'Manufacturing', share: 18.98 },
    { label: 'Wholesale and retail trade', share: 13.08 },
    { label: 'Agriculture, forestry and fishing', share: 12.61 },
    { label: 'Construction', share: 10.43 },
    { label: 'Mining and quarrying', share: 8.67 },
    { label: 'Transport and storage', share: 6.42 },
    { label: 'Public administration and defence', share: 5.87 },
    { label: 'Information and communication', share: 4.32 },
    { label: 'Financial services', share: 4.14 },
    { label: 'All other industries', share: 15.48 },
  ],
};

export const economyFacts = [
  { label: 'Exports of goods', value: 'US$264.7 billion', source: 'BPS, 2024' },
  { label: 'Imports of goods', value: 'US$233.7 billion', source: 'BPS, 2024' },
  { label: 'Trade surplus', value: 'US$31.0 billion', source: 'BPS, 2024' },
  { label: 'Largest export', value: 'Coal, then palm oil and iron & steel', source: 'BPS, 2024' },
  { label: 'Policy interest rate', value: '6.00%', note: 'BI Rate at the end of 2024', source: 'Bank Indonesia, 2024' },
  { label: 'Exchange rate', value: 'Rp 15,850 per US$1', note: 'Average for the year, roughly', source: 'Bank Indonesia, 2024' },
  { label: 'People in work', value: '144.6 million', note: 'Employed persons, August', source: 'BPS, 2024' },
  { label: 'Informal workers', value: '57.9%', note: 'Share of all employed, August', source: 'BPS, 2024' },
  { label: 'Gini ratio', value: '0.379', note: 'Expenditure inequality, March (0 = equal, 1 = unequal)', source: 'BPS, 2024' },
  { label: 'Jakarta minimum wage', value: 'Rp 5,396,761 a month', note: 'Provincial minimum, 2025', source: 'Jakarta provincial government, 2025' },
];

// Age structure: share of the population in each five-year band, split by
// sex. Negative direction (male) is drawn to the left by the chart code.
export const agePyramid = {
  title: 'Age and sex structure, 2024',
  source: 'BPS / UN World Population Prospects estimates, 2024',
  bands: [
    { age: '0–4', male: 4.3, female: 4.1 },
    { age: '5–9', male: 4.4, female: 4.2 },
    { age: '10–14', male: 4.3, female: 4.1 },
    { age: '15–19', male: 4.2, female: 4.0 },
    { age: '20–24', male: 4.3, female: 4.1 },
    { age: '25–29', male: 4.2, female: 4.1 },
    { age: '30–34', male: 4.1, female: 4.0 },
    { age: '35–39', male: 3.9, female: 3.8 },
    { age: '40–44', male: 3.6, female: 3.6 },
    { age: '45–49', male: 3.3, female: 3.3 },
    { age: '50–54', male: 2.9, female: 3.0 },
    { age: '55–59', male: 2.5, female: 2.6 },
    { age: '60–64', male: 2.0, female: 2.2 },
    { age: '65–69', male: 1.5, female: 1.7 },
    { age: '70–74', male: 1.0, female: 1.2 },
    { age: '75+', male: 0.9, female: 1.3 },
  ],
};

export const religions = {
  title: 'Religions followed, 2023',
  source: 'Ministry of Home Affairs civil registration data, 2023',
  parts: [
    { label: 'Islam', share: 87.2 },
    { label: 'Protestant Christianity', share: 7.5 },
    { label: 'Roman Catholicism', share: 3.1 },
    { label: 'Hinduism', share: 1.7 },
    { label: 'Buddhism', share: 0.7 },
    { label: 'Confucianism and others', share: 0.2 },
  ],
};

export const peopleFacts = [
  { label: 'Median age', value: '30.2 years', source: 'UN World Population Prospects, 2024' },
  { label: 'Living in towns and cities', value: '58.6%', source: 'World Bank, 2024' },
  { label: 'Population density', value: '148 people per km²', note: 'National average; Jakarta exceeds 16,000 per km²', source: 'BPS, 2024' },
  { label: 'Fertility rate', value: '2.1 children per woman', source: 'World Bank, 2023' },
  { label: 'Infant mortality', value: '18.6 per 1,000 live births', source: 'World Bank, 2023' },
  { label: 'Literacy, age 15+', value: '96.4%', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '8.9 years', note: 'Population aged 25 and over', source: 'BPS, 2024' },
  { label: 'Internet users', value: '221.6 million (79.5% of the population)', source: 'APJII survey, 2024' },
  { label: 'Ethnic groups', value: '1,300+', note: 'Largest: Javanese about 40%, Sundanese about 15%', source: 'BPS, 2010 census classification' },
  { label: 'Working-age share', value: '69.1%', note: 'Aged 15 to 64 — the demographic dividend window', source: 'BPS, 2024' },
];

// The 38 provinces. population is the 2020 census count in thousands;
// areaKm2 is land area; hdi is the BPS Human Development Index 2024.
// slug is the province's address on this site.
export const provinces = [
  { slug: 'aceh', name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', population: 5275, areaKm2: 57956, hdi: 74.4 },
  { slug: 'sumatera-utara', name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 14799, areaKm2: 72981, hdi: 75.8 },
  { slug: 'sumatera-barat', name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', population: 5534, areaKm2: 42012, hdi: 76.4 },
  { slug: 'riau', name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 6394, areaKm2: 87024, hdi: 76.2 },
  { slug: 'kepulauan-riau', name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', population: 2065, areaKm2: 8202, hdi: 79.9 },
  { slug: 'jambi', name: 'Jambi', capital: 'Jambi City', island: 'Sumatra', population: 3548, areaKm2: 50058, hdi: 74.7 },
  { slug: 'sumatera-selatan', name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8467, areaKm2: 91592, hdi: 74.6 },
  { slug: 'kepulauan-bangka-belitung', name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', island: 'Sumatra', population: 1456, areaKm2: 16424, hdi: 74.2 },
  { slug: 'bengkulu', name: 'Bengkulu', capital: 'Bengkulu City', island: 'Sumatra', population: 2011, areaKm2: 19919, hdi: 74.3 },
  { slug: 'lampung', name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9008, areaKm2: 34624, hdi: 73.2 },
  { slug: 'jakarta', name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 10562, areaKm2: 664, hdi: 84.2 },
  { slug: 'jawa-barat', name: 'West Java', capital: 'Bandung', island: 'Java', population: 48274, areaKm2: 35378, hdi: 74.4 },
  { slug: 'banten', name: 'Banten', capital: 'Serang', island: 'Java', population: 11905, areaKm2: 9663, hdi: 74.9 },
  { slug: 'jawa-tengah', name: 'Central Java', capital: 'Semarang', island: 'Java', population: 36516, areaKm2: 32801, hdi: 74.9 },
  { slug: 'yogyakarta', name: 'Yogyakarta', capital: 'Yogyakarta City', island: 'Java', population: 3669, areaKm2: 3133, hdi: 81.6 },
  { slug: 'jawa-timur', name: 'East Java', capital: 'Surabaya', island: 'Java', population: 40666, areaKm2: 47796, hdi: 75.3 },
  { slug: 'bali', name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', population: 4318, areaKm2: 5780, hdi: 79.3 },
  { slug: 'nusa-tenggara-barat', name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Bali & Nusa Tenggara', population: 5320, areaKm2: 20153, hdi: 72.8 },
  { slug: 'nusa-tenggara-timur', name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Bali & Nusa Tenggara', population: 5325, areaKm2: 48718, hdi: 67.7 },
  { slug: 'kalimantan-barat', name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', population: 5414, areaKm2: 147307, hdi: 71.5 },
  { slug: 'kalimantan-tengah', name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', population: 2670, areaKm2: 153564, hdi: 74.4 },
  { slug: 'kalimantan-selatan', name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', population: 4073, areaKm2: 38744, hdi: 74.2 },
  { slug: 'kalimantan-timur', name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', population: 3766, areaKm2: 127346, hdi: 79.9 },
  { slug: 'kalimantan-utara', name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', population: 702, areaKm2: 75468, hdi: 73.5 },
  { slug: 'sulawesi-utara', name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', population: 2622, areaKm2: 13892, hdi: 76.3 },
  { slug: 'gorontalo', name: 'Gorontalo', capital: 'Gorontalo City', island: 'Sulawesi', population: 1172, areaKm2: 11257, hdi: 72.4 },
  { slug: 'sulawesi-tengah', name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', population: 2986, areaKm2: 61841, hdi: 72.2 },
  { slug: 'sulawesi-barat', name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', population: 1419, areaKm2: 16787, hdi: 70.5 },
  { slug: 'sulawesi-selatan', name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9073, areaKm2: 46717, hdi: 75.2 },
  { slug: 'sulawesi-tenggara', name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', population: 2624, areaKm2: 38068, hdi: 74.0 },
  { slug: 'maluku', name: 'Maluku', capital: 'Ambon', island: 'Maluku & Papua', population: 1849, areaKm2: 46914, hdi: 72.8 },
  { slug: 'maluku-utara', name: 'North Maluku', capital: 'Sofifi', island: 'Maluku & Papua', population: 1282, areaKm2: 31983, hdi: 72.5 },
  { slug: 'papua-barat', name: 'West Papua', capital: 'Manokwari', island: 'Maluku & Papua', population: 542, areaKm2: 64742, hdi: 68.7 },
  { slug: 'papua-barat-daya', name: 'Southwest Papua', capital: 'Sorong', island: 'Maluku & Papua', population: 591, areaKm2: 39097, hdi: 69.8 },
  { slug: 'papua', name: 'Papua', capital: 'Jayapura', island: 'Maluku & Papua', population: 1061, areaKm2: 82681, hdi: 63.0 },
  { slug: 'papua-tengah', name: 'Central Papua', capital: 'Nabire', island: 'Maluku & Papua', population: 1343, areaKm2: 61073, hdi: 58.9 },
  { slug: 'papua-pegunungan', name: 'Highland Papua', capital: 'Wamena', island: 'Maluku & Papua', population: 1390, areaKm2: 51327, hdi: 54.4 },
  { slug: 'papua-selatan', name: 'South Papua', capital: 'Merauke', island: 'Maluku & Papua', population: 517, areaKm2: 117849, hdi: 68.9 },
];

export const provinceSource = 'Population: BPS Population Census 2020 (thousands). Area: BPS provincial figures in figures. Human Development Index: BPS, 2024. Four Papuan provinces were split in 2022; their census counts are the 2020 counts of their present-day areas, rounded.';

export const sources = [
  { name: 'BPS — Statistics Indonesia', what: 'Censuses, national accounts, prices, labour force, poverty and provincial statistics. Most figures on this site are BPS figures.' },
  { name: 'World Bank, World Development Indicators', what: 'GDP in current US dollars, GDP per person, life expectancy, fertility and urban share, used where an international comparison series is clearer.' },
  { name: 'Bank Indonesia', what: 'The policy rate (BI Rate) and the rupiah exchange rate.' },
  { name: 'APJII — Indonesian Internet Service Providers Association', what: 'The annual internet penetration survey: 221.6 million users in 2024.' },
  { name: 'Ministry of Home Affairs', what: 'Civil registration counts by religion, 2023.' },
  { name: 'UN World Population Prospects', what: 'Median age and the age-and-sex structure estimates for 2024.' },
];

export const readingNotes = [
  'Population on the overview is the BPS mid-year estimate for 2024. Province populations are the 2020 census, the last complete count, so the province table sums to the 2020 national total of 270.2 million, not to the 2024 estimate.',
  'Growth, inflation and the industry shares are BPS national-accounts and price figures. GDP in dollars is the World Bank series, which converts at the average exchange rate of the year.',
  'The Human Development Index runs from 0 to 100 in the BPS publication. Jakarta scores highest (84.2); the newest highland provinces of Papua score lowest, which is the gap Indonesian regional policy argues about most.',
  'Figures are rounded for reading: populations to one decimal of a million, money to one decimal of a billion. The province table keeps census counts in thousands so sorting stays exact.',
];
