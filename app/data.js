// BharatStats data: every figure is a real published figure, labelled here and on the
// page with its source and year. "approx." marks a rounded estimate. Figures were compiled
// on 26 Nov 2026 from the sources named; no figure is fetched from the network.

export const META = {
  country: 'India',
  compiled: '26 November 2026',
  areaKm2: 3287263,
  capital: 'New Delhi',
  currency: 'Indian rupee (INR)',
  statesUts: 36,
};

export const OVERVIEW = [
  { label: 'Population', value: '1.45 billion', note: 'approx., 2024', source: 'UN World Population Prospects 2024' },
  { label: 'GDP (nominal)', value: '$3.91 trillion', note: 'approx., 2024', source: 'IMF World Economic Outlook' },
  { label: 'GDP per person', value: '$2,700', note: 'approx., 2024', source: 'IMF World Economic Outlook' },
  { label: 'Life expectancy', value: '67.7 years', note: '2023', source: 'UN World Population Prospects' },
  { label: 'Literacy rate', value: '77.7%', note: '2017–18', source: 'National Statistical Office, NSS' },
  { label: 'Land area', value: '3.29m km²', note: 'official area', source: 'Survey of India / Census 2011' },
];

// Population in millions, by census year; 2024 is a UN estimate.
export const POPULATION_SERIES = [
  { year: 1951, pop: 361, source: 'Census of India 1951' },
  { year: 1961, pop: 439, source: 'Census of India 1961' },
  { year: 1971, pop: 548, source: 'Census of India 1971' },
  { year: 1981, pop: 683, source: 'Census of India 1981' },
  { year: 1991, pop: 846, source: 'Census of India 1991' },
  { year: 2001, pop: 1029, source: 'Census of India 2001' },
  { year: 2011, pop: 1211, source: 'Census of India 2011' },
  { year: 2024, pop: 1450, source: 'UN World Population Prospects 2024, approx.' },
];

// Nominal GDP in $ billion (IMF World Economic Outlook, approx.) with population in
// millions (UN) so per-capita dollars are derived, not asserted.
export const GDP_SERIES = [
  { year: 2010, gdp: 1676, pop: 1234 },
  { year: 2012, gdp: 1828, pop: 1272 },
  { year: 2014, gdp: 2039, pop: 1312 },
  { year: 2016, gdp: 2294, pop: 1353 },
  { year: 2018, gdp: 2702, pop: 1373 },
  { year: 2020, gdp: 2671, pop: 1396 },
  { year: 2022, gdp: 3350, pop: 1417 },
  { year: 2023, gdp: 3570, pop: 1429 },
  { year: 2024, gdp: 3910, pop: 1451 },
];

export const SECTORS = [
  { name: 'Services', share: 55, note: 'approx. 55% of GVA, 2023–24', source: 'Ministry of Statistics and Programme Implementation' },
  { name: 'Industry', share: 28, note: 'approx. 28% of GVA, 2023–24', source: 'Ministry of Statistics and Programme Implementation' },
  { name: 'Agriculture & allied', share: 17, note: 'approx. 17% of GVA, 2023–24', source: 'Ministry of Statistics and Programme Implementation' },
];

export const ECONOMY_FACTS = [
  { label: 'Real GDP growth', value: '6.5%', note: '2024–25', source: 'Ministry of Statistics and Programme Implementation' },
  { label: 'Consumer price inflation', value: '4.7%', note: 'average, 2024–25', source: 'National Statistical Office' },
  { label: 'Unemployment rate', value: '3.2%', note: '2023–24 (CWS)', source: 'Periodic Labour Force Survey' },
  { label: 'Foreign exchange reserves', value: '$640bn', note: 'approx., 2024', source: 'Reserve Bank of India' },
  { label: 'Goods exports', value: '$437bn', note: '2023–24', source: 'Ministry of Commerce and Industry' },
  { label: 'Goods imports', value: '$678bn', note: '2023–24', source: 'Ministry of Commerce and Industry' },
];

export const HEALTH_FACTS = [
  { label: 'Life expectancy at birth', value: '67.7 years', note: '2023', source: 'UN World Population Prospects' },
  { label: 'Infant mortality rate', value: '28', note: 'per 1,000 live births, 2020', source: 'Sample Registration System' },
  { label: 'Under-five mortality rate', value: '32', note: 'per 1,000 live births, 2020', source: 'Sample Registration System' },
  { label: 'Maternal mortality ratio', value: '97', note: 'per 100,000 live births, 2018–20', source: 'Sample Registration System' },
  { label: 'Children fully immunised', value: '76.4%', note: 'age 12–23 months, 2019–21', source: 'National Family Health Survey-5' },
  { label: 'Institutional deliveries', value: '88.6%', note: '2019–21', source: 'National Family Health Survey-5' },
];

export const EDUCATION_FACTS = [
  { label: 'Literacy rate (age 7+)', value: '77.7%', note: '2017–18', source: 'National Statistical Office, NSS' },
  { label: 'Male literacy', value: '84.7%', note: '2017–18', source: 'National Statistical Office, NSS' },
  { label: 'Female literacy', value: '70.3%', note: '2017–18', source: 'National Statistical Office, NSS' },
  { label: 'School students enrolled', value: '248 million', note: 'approx., 2021–22', source: 'UDISE+ (Ministry of Education)' },
  { label: 'Higher education enrolment', value: '43.3 million', note: '2021–22', source: 'All India Survey on Higher Education' },
  { label: 'Gross enrolment ratio, higher ed.', value: '28.4%', note: '2021–22', source: 'All India Survey on Higher Education' },
];

export const POPULATION_FACTS = [
  { label: 'Population density', value: '382 / km²', note: 'Census 2011; approx. 441 / km² in 2024', source: 'Census of India / UN' },
  { label: 'Urban population', value: '31.2%', note: 'Census 2011; approx. 36% in 2024 (UN est.)', source: 'Census of India / UN' },
  { label: 'Sex ratio', value: '943', note: 'females per 1,000 males, Census 2011', source: 'Census of India 2011' },
  { label: 'Median age', value: '28.4 years', note: '2024', source: 'UN World Population Prospects' },
  { label: 'Annual population growth', value: '0.9%', note: 'approx., 2024', source: 'UN World Population Prospects' },
  { label: 'States and Union Territories', value: '36', note: '28 states, 8 Union Territories', source: 'Government of India' },
];

// States and Union Territories: population from the Census of India 2011 and land
// area in km² (official figures, rounded). Density is computed from these two columns.
// Andhra Pradesh and Telangana are shown as the post-2014 states, using their 2011
// populations within the old undivided state; Jammu & Kashmir is the 2011 figure for
// the erstwhile state, and Ladakh is listed separately with its 2011 population.
export const STATES = [
  { name: 'Uttar Pradesh', pop: 199812341, area: 240928 },
  { name: 'Maharashtra', pop: 112374333, area: 307713 },
  { name: 'Bihar', pop: 104099452, area: 94163 },
  { name: 'West Bengal', pop: 91276115, area: 88752 },
  { name: 'Madhya Pradesh', pop: 72626809, area: 308252 },
  { name: 'Tamil Nadu', pop: 72147030, area: 130058 },
  { name: 'Rajasthan', pop: 68548437, area: 342239 },
  { name: 'Karnataka', pop: 61095297, area: 191791 },
  { name: 'Gujarat', pop: 60439692, area: 196244 },
  { name: 'Andhra Pradesh', pop: 49577103, area: 160205 },
  { name: 'Odisha', pop: 41974218, area: 155707 },
  { name: 'Telangana', pop: 35193978, area: 112077 },
  { name: 'Kerala', pop: 33406061, area: 38863 },
  { name: 'Jharkhand', pop: 32988134, area: 79716 },
  { name: 'Assam', pop: 31205576, area: 78438 },
  { name: 'Punjab', pop: 27743338, area: 50362 },
  { name: 'Chhattisgarh', pop: 25545198, area: 135192 },
  { name: 'Haryana', pop: 25351462, area: 44212 },
  { name: 'Delhi', pop: 16787941, area: 1484 },
  { name: 'Jammu and Kashmir', pop: 12541302, area: 222236 },
  { name: 'Uttarakhand', pop: 10086292, area: 53483 },
  { name: 'Himachal Pradesh', pop: 6864602, area: 55673 },
  { name: 'Tripura', pop: 3673917, area: 10486 },
  { name: 'Meghalaya', pop: 2966889, area: 22429 },
  { name: 'Manipur', pop: 2855794, area: 22327 },
  { name: 'Nagaland', pop: 1978502, area: 16579 },
  { name: 'Goa', pop: 1458545, area: 3702 },
  { name: 'Arunachal Pradesh', pop: 1383727, area: 83743 },
  { name: 'Puducherry', pop: 1247953, area: 492 },
  { name: 'Mizoram', pop: 1097206, area: 21081 },
  { name: 'Chandigarh', pop: 1055450, area: 114 },
  { name: 'Sikkim', pop: 610577, area: 7096 },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', pop: 585764, area: 603 },
  { name: 'Andaman and Nicobar Islands', pop: 380581, area: 8249 },
  { name: 'Ladakh', pop: 274289, area: 59146 },
  { name: 'Lakshadweep', pop: 64473, area: 32 },
];

// What the "Find a statistic" search looks through: label, answer, source and the
// page (hash route) that explains it.
export const STAT_INDEX = [
  { q: 'population of India', a: '1.45 billion (approx., 2024)', source: 'UN World Population Prospects 2024', route: '#/population' },
  { q: 'population of Uttar Pradesh', a: '199.8 million (Census 2011)', source: 'Census of India 2011', route: '#/states' },
  { q: 'GDP of India', a: '$3.91 trillion, nominal (approx., 2024)', source: 'IMF World Economic Outlook', route: '#/economy' },
  { q: 'GDP per capita India', a: '$2,700 (approx., 2024)', source: 'IMF World Economic Outlook', route: '#/economy' },
  { q: 'GDP growth rate India', a: '6.5% real growth (2024–25)', source: 'Ministry of Statistics and Programme Implementation', route: '#/economy' },
  { q: 'life expectancy India', a: '67.7 years (2023)', source: 'UN World Population Prospects', route: '#/health' },
  { q: 'infant mortality rate India', a: '28 per 1,000 live births (2020)', source: 'Sample Registration System', route: '#/health' },
  { q: 'maternal mortality ratio India', a: '97 per 100,000 live births (2018–20)', source: 'Sample Registration System', route: '#/health' },
  { q: 'literacy rate India', a: '77.7% (2017–18)', source: 'National Statistical Office, NSS', route: '#/education' },
  { q: 'female literacy India', a: '70.3% (2017–18)', source: 'National Statistical Office, NSS', route: '#/education' },
  { q: 'school enrolment India', a: '248 million students (approx., 2021–22)', source: 'UDISE+', route: '#/education' },
  { q: 'higher education enrolment India', a: '43.3 million (2021–22)', source: 'All India Survey on Higher Education', route: '#/education' },
  { q: 'unemployment rate India', a: '3.2% (2023–24)', source: 'Periodic Labour Force Survey', route: '#/economy' },
  { q: 'inflation rate India', a: '4.7% CPI, average (2024–25)', source: 'National Statistical Office', route: '#/economy' },
  { q: 'forex reserves India', a: '$640 billion (approx., 2024)', source: 'Reserve Bank of India', route: '#/economy' },
  { q: 'exports of India', a: '$437 billion of goods (2023–24)', source: 'Ministry of Commerce and Industry', route: '#/economy' },
  { q: 'area of India', a: '3,287,263 km²', source: 'Survey of India / Census 2011', route: '#/population' },
  { q: 'population density India', a: '382 people per km² (Census 2011)', source: 'Census of India 2011', route: '#/population' },
  { q: 'urban population India', a: '31.2% (Census 2011)', source: 'Census of India 2011', route: '#/population' },
  { q: 'sex ratio India', a: '943 females per 1,000 males (Census 2011)', source: 'Census of India 2011', route: '#/population' },
  { q: 'median age India', a: '28.4 years (2024)', source: 'UN World Population Prospects', route: '#/population' },
  { q: 'capital of India', a: 'New Delhi', source: 'Government of India', route: '#/' },
  { q: 'how many states in India', a: '28 states and 8 Union Territories (36 in all)', source: 'Government of India', route: '#/states' },
  { q: 'largest state by population', a: 'Uttar Pradesh — 199.8 million (Census 2011)', source: 'Census of India 2011', route: '#/states' },
  { q: 'largest state by area', a: 'Rajasthan — 342,239 km²', source: 'Census of India 2011', route: '#/states' },
  { q: 'services share of economy', a: 'About 55% of GVA (2023–24)', source: 'Ministry of Statistics and Programme Implementation', route: '#/economy' },
  { q: 'agriculture share of economy', a: 'About 17% of GVA (2023–24)', source: 'Ministry of Statistics and Programme Implementation', route: '#/economy' },
  { q: 'children immunised India', a: '76.4% fully immunised, age 12–23 months (2019–21)', source: 'National Family Health Survey-5', route: '#/health' },
  { q: 'under-five mortality India', a: '32 per 1,000 live births (2020)', source: 'Sample Registration System', route: '#/health' },
  { q: 'gross enrolment ratio higher education', a: '28.4% (2021–22)', source: 'All India Survey on Higher Education', route: '#/education' },
];

export const SOURCES = [
  { name: 'Census of India 2011', what: 'State populations, density, sex ratio, urban share, land area', year: '2011' },
  { name: 'UN World Population Prospects 2024', what: 'Total population 2024, median age, life expectancy, growth', year: '2024' },
  { name: 'IMF World Economic Outlook', what: 'Nominal GDP and GDP per person', year: '2024' },
  { name: 'Ministry of Statistics and Programme Implementation', what: 'Real GDP growth, sector shares of GVA', year: '2023–24 / 2024–25' },
  { name: 'National Statistical Office', what: 'Literacy, consumer price inflation', year: '2017–18 / 2024–25' },
  { name: 'Sample Registration System', what: 'Infant, under-five and maternal mortality', year: '2018–20 / 2020' },
  { name: 'National Family Health Survey-5', what: 'Immunisation, institutional deliveries', year: '2019–21' },
  { name: 'Periodic Labour Force Survey', what: 'Unemployment rate', year: '2023–24' },
  { name: 'Reserve Bank of India', what: 'Foreign exchange reserves', year: '2024' },
  { name: 'Ministry of Commerce and Industry', what: 'Goods exports and imports', year: '2023–24' },
  { name: 'UDISE+ (Ministry of Education)', what: 'School enrolment', year: '2021–22' },
  { name: 'All India Survey on Higher Education', what: 'Higher education enrolment and gross enrolment ratio', year: '2021–22' },
  { name: 'Survey of India', what: 'Total land area', year: 'official' },
];
