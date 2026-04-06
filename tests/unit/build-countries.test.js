import { describe, expect, it } from 'vitest';
import sample from '../fixtures/rest-countries-sample.json' with { type: 'json' };
import { normalizeCountries } from '../../scripts/build-countries.mjs';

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
});
