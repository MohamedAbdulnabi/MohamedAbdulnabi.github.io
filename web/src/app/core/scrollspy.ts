import { Injectable, signal } from '@angular/core';

/** Tells the header which section of the home page is on screen. */
@Injectable({ providedIn: 'root' })
export class ScrollSpy {
  readonly active = signal<string | null>(null);
  private observer: IntersectionObserver | null = null;

  observe(ids: readonly string[]): void {
    this.disconnect();
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          this.active.set(visible[visible.length - 1].target.id);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) {
        this.observer.observe(element);
      }
    }
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.active.set(null);
  }
}
