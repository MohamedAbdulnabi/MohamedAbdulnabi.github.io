import * as PRIVACY_CONTENT from './privacy';
import * as PROFILE_CONTENT from './profile';
import { TRANSLATED_KEYS, TRANSLATIONS } from './translations';
import { UI } from './ui';

function isLocalized(value: unknown): value is { en: string; ar: string } {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { en?: unknown }).en === 'string' &&
    typeof (value as { ar?: unknown }).ar === 'string'
  );
}

function collect(value: unknown, into: Set<string>): Set<string> {
  if (isLocalized(value)) {
    into.add(value.en);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collect(item, into));
  } else if (typeof value === 'object' && value !== null) {
    Object.values(value).forEach((item) => collect(item, into));
  }
  return into;
}

describe('French and German translations', () => {
  const english = collect([UI, ...Object.values(PROFILE_CONTENT), ...Object.values(PRIVACY_CONTENT)], new Set<string>());

  it('cover every English text on the site', () => {
    for (const lang of ['fr', 'de'] as const) {
      const missing = [...english].filter((text) => !TRANSLATIONS[lang][text]);
      expect(missing, `missing ${lang}`).toEqual([]);
    }
  });

  it('hold no entries for text the site no longer shows', () => {
    const stale = TRANSLATED_KEYS.filter((key) => !english.has(key));
    expect(stale).toEqual([]);
  });

  it('are never left empty or copied from Arabic', () => {
    const arabic = /[؀-ۿ]/;
    for (const lang of ['fr', 'de'] as const) {
      for (const [key, text] of Object.entries(TRANSLATIONS[lang])) {
        expect(text.trim(), `${lang}: ${key}`).not.toBe('');
        expect(arabic.test(text), `${lang}: ${key}`).toBe(false);
      }
    }
  });
});
