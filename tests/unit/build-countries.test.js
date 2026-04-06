import { describe, expect, it } from 'vitest';
import sample from '../fixtures/rest-countries-sample.json' with { type: 'json' };
import { deriveCategory, deriveLocationLabel, normalizeCountries } from '../../scripts/build-countries.mjs';

describe('normalizeCountries', () => {
  it('maps API rows into runtime quiz entries with overrides', () => {
    const result = normalizeCountries(sample);

    expect(result[0]).toMatchObject({
      iso2: 'KR',
      nameKo: '대한민국'
    });

    expect(result.every((entry) => entry.flagUrl.endsWith('.svg'))).toBe(true);
    expect(result.every((entry) => entry.locationLabel.length > 0)).toBe(true);
  });

  it('derives separate user-facing categories for north and south america', () => {
    expect(
      deriveCategory({
        continents: ['North America'],
        region: 'Americas'
      })
    ).toBe('북아메리카');

    expect(
      deriveCategory({
        continents: ['South America'],
        region: 'Americas'
      })
    ).toBe('남아메리카');

    expect(
      deriveCategory({
        region: 'Americas',
        subregion: 'Caribbean'
      })
    ).toBe('북아메리카');

    expect(
      deriveCategory({
        region: 'Americas',
        subregion: 'South America'
      })
    ).toBe('남아메리카');
  });

  it('keeps oceania as its own default category', () => {
    expect(
      deriveCategory({
        continents: ['Oceania'],
        region: 'Oceania'
      })
    ).toBe('오세아니아');
  });

  it('keeps the location label user-facing when americas only has a broad region fallback', () => {
    expect(
      deriveLocationLabel(
        {
          region: 'Americas'
        },
        '남아메리카'
      )
    ).toBe('남아메리카');
  });
});
