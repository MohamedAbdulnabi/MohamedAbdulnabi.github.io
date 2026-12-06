import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, Injectable, PLATFORM_ID, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { TRANSLATIONS } from '../content/translations';

export type Lang = 'en' | 'ar' | 'fr' | 'de';

/** Content is written in English and Arabic next to each other. French and German come from content/translations.ts. */
export type Localized = Readonly<{ en: string; ar: string }>;

export const L = (en: string, ar: string): Localized => ({ en, ar });

export interface LanguageOption {
  readonly code: Lang;
  /** The language's name in that language, so every visitor can find their own. */
  readonly name: string;
  readonly dir: 'ltr' | 'rtl';
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
];

const STORAGE_KEY = 'portfolio.lang';

const isLang = (value: unknown): value is Lang => LANGUAGES.some((l) => l.code === value);

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Always starts in English so the prerendered HTML and the first client render match. */
  readonly lang = signal<Lang>('en');
  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly current = computed(() => LANGUAGES.find((l) => l.code === this.lang())!);

  constructor() {
    effect(() => {
      const root = this.document.documentElement;
      root.lang = this.lang();
      root.dir = this.current().dir;
    });

    afterNextRender(() => {
      const saved = this.read();
      if (saved) {
        this.lang.set(saved);
      }
    });
  }

  t(text: Localized): string {
    const lang = this.lang();
    if (lang === 'en' || lang === 'ar') {
      return text[lang];
    }
    return TRANSLATIONS[lang][text.en] ?? text.en;
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    if (this.browser) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Storage can be blocked; the choice then simply is not remembered.
      }
    }
  }

  private read(): Lang | null {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return isLang(value) ? value : null;
    } catch {
      return null;
    }
  }
}
