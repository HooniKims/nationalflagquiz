import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { COUNTRY_OVERRIDES } from './country-overrides.mjs';

const REST_COUNTRIES_URL =
  'https://restcountries.com/v3.1/all?fields=name,translations,cca2,cca3,region,subregion,continents,landlocked,flags';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'public', 'countries.json');

const CATEGORY_BY_REGION = new Map([
  ['asia', '아시아'],
  ['europe', '유럽'],
  ['africa', '아프리카'],
  ['oceania', '오세아니아'],
  ['north america', '북아메리카'],
  ['south america', '남아메리카']
]);

const CATEGORY_BY_SUBREGION = new Map([
  ['caribbean', '북아메리카'],
  ['central america', '북아메리카'],
  ['north america', '북아메리카'],
  ['south america', '남아메리카']
]);

const LOCATION_LABELS = new Map([
  ['africa', '아프리카'],
  ['asia', '아시아'],
  ['caribbean', '카리브해'],
  ['central america', '중앙아메리카'],
  ['central asia', '중앙아시아'],
  ['eastern africa', '동아프리카'],
  ['eastern asia', '동아시아'],
  ['eastern europe', '동유럽'],
  ['europe', '유럽'],
  ['melanesia', '멜라네시아'],
  ['micronesia', '미크로네시아'],
  ['middle africa', '중앙아프리카'],
  ['north america', '북아메리카'],
  ['northern africa', '북아프리카'],
  ['northern europe', '북유럽'],
  ['oceania', '오세아니아'],
  ['polynesia', '폴리네시아'],
  ['south america', '남아메리카'],
  ['south-eastern asia', '동남아시아'],
  ['southeastern asia', '동남아시아'],
  ['southern africa', '남아프리카'],
  ['southern asia', '남아시아'],
  ['southern europe', '남유럽'],
  ['western africa', '서아프리카'],
  ['western asia', '서아시아'],
  ['western europe', '서유럽']
]);

function normalizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function mapCategoryValue(value) {
  return CATEGORY_BY_REGION.get(normalizeText(value).toLowerCase()) ?? '';
}

function mapLocationValue(value) {
  return LOCATION_LABELS.get(normalizeText(value).toLowerCase()) ?? normalizeText(value);
}

export function deriveCategory(country) {
  const primaryContinent = country?.continents?.find(Boolean);
  return (
    mapCategoryValue(primaryContinent) ||
    CATEGORY_BY_SUBREGION.get(normalizeText(country?.subregion).toLowerCase()) ||
    mapCategoryValue(country?.region) ||
    '기타'
  );
}

export function deriveLocationLabel(country, category) {
  const subregionLabel = mapLocationValue(country?.subregion);
  const regionLabel = mapLocationValue(country?.region);
  const baseLabel = normalizeText(category) || '기타';
  const regionKey = normalizeText(country?.region).toLowerCase();

  if (subregionLabel && subregionLabel !== baseLabel) {
    return `${baseLabel} · ${subregionLabel}`;
  }

  if (regionKey === 'americas' && (baseLabel === '북아메리카' || baseLabel === '남아메리카')) {
    return baseLabel;
  }

  if (regionLabel && regionLabel !== baseLabel) {
    return `${baseLabel} · ${regionLabel}`;
  }

  return baseLabel;
}

function getKoreanName(country) {
  return (
    normalizeText(country?.translations?.kor?.common) ||
    normalizeText(country?.translations?.kor?.official) ||
    normalizeText(country?.name?.common) ||
    normalizeText(country?.name?.official)
  );
}

function getEnglishName(country) {
  return normalizeText(country?.name?.common) || normalizeText(country?.name?.official);
}

export function normalizeCountries(rawCountries) {
  return rawCountries
    .filter((country) => normalizeText(country?.cca2).length === 2)
    .map((country) => {
      const iso2 = normalizeText(country.cca2).toUpperCase();
      const override = COUNTRY_OVERRIDES[iso2] ?? {};
      const category = override.category ?? deriveCategory(country);
      const nameKo = override.nameKo ?? getKoreanName(country);
      const nameEn = getEnglishName(country);
      const locationLabel = override.locationLabel ?? deriveLocationLabel(country, category);

      return {
        id: iso2.toLowerCase(),
        iso2,
        nameKo,
        nameEn,
        category,
        locationLabel,
        flagUrl: `https://flagcdn.com/${iso2.toLowerCase()}.svg`
      };
    })
    .filter(
      (country) =>
        normalizeText(country.nameKo).length > 0 &&
        normalizeText(country.nameEn).length > 0 &&
        normalizeText(country.locationLabel).length > 0
    )
    .sort((left, right) => left.nameKo.localeCompare(right.nameKo, 'ko-KR'));
}

async function fetchCountries() {
  const response = await fetch(REST_COUNTRIES_URL, {
    headers: {
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`REST Countries request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function main() {
  const rawCountries = await fetchCountries();
  const countries = normalizeCountries(rawCountries);

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(countries, null, 2)}\n`, 'utf8');

  console.log(`Wrote ${countries.length} countries to ${OUTPUT_PATH}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
