import { DestroyRef, Directive, ElementRef, afterNextRender, inject, signal } from '@angular/core';

/**
 * Fades an element in the first time it scrolls into view.
 * The element is visible in the prerendered HTML and for visitors without scripting or who prefer reduced motion.
 */
@Directive({
  selector: '[reveal]',
  host: { '[class.reveal]': 'armed()', '[class.in]': 'shown()' },
})
export class RevealDirective {
  protected readonly armed = signal(false);
  protected readonly shown = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof IntersectionObserver === 'undefined') {
        return;
      }

      this.armed.set(true);
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.shown.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
