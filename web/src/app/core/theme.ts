import { DOCUMENT, Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const STORAGE_KEY = 'portfolio.theme';

/**
 * Light or dark mode. A small script in index.html applies the saved choice, or the system setting,
 * before the first paint, so dark-mode visitors never see a flash of the light page. This service starts from that.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly dark = signal(isPlatformBrowser(inject(PLATFORM_ID)) && this.document.documentElement.classList.contains('dark'));

  constructor() {
    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.dark());
    });
  }

  toggle(): void {
    this.dark.update((value) => !value);
    try {
      localStorage.setItem(STORAGE_KEY, this.dark() ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the choice then simply is not remembered.
    }
  }
}
