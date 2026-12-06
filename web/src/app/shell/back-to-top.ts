import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { UI } from '../content/ui';
import { IconComponent } from '../core/icon';
import { LanguageService } from '../core/language';

/** Pixels the visitor has to scroll before the button shows. */
export const SHOW_AFTER = 400;

/** A round button that appears after scrolling down. Its ring fills as the visitor reads further. */
@Component({
  selector: 'app-back-to-top',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="to-top"
      [class.show]="visible()"
      [attr.inert]="visible() ? null : ''"
      [attr.aria-label]="lang.t(ui.top)"
      (click)="up()"
    >
      <svg class="ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle class="track" cx="24" cy="24" r="21" />
        <circle class="bar" cx="24" cy="24" r="21" pathLength="100" [attr.stroke-dashoffset]="100 - progress() * 100" />
      </svg>
      <app-icon name="arrow-up" />
      <span class="tip" aria-hidden="true">{{ lang.t(ui.top) }}</span>
    </button>
  `,
})
export class BackToTopComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI.footer;
  protected readonly visible = signal(false);
  protected readonly progress = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      let frame = 0;
      const measure = () => {
        frame = 0;
        const root = document.documentElement;
        const max = root.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        this.visible.set(y > SHOW_AFTER);
        this.progress.set(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      };
      const onScroll = () => {
        if (!frame) {
          frame = requestAnimationFrame(measure);
        }
      };

      measure();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
      });
    });
  }

  up(): void {
    const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
  }
}
