import { Component, computed, inject, signal } from '@angular/core';
import { PORTRAIT_ALT } from '../content/profile';
import { LanguageService } from '../core/language';

const MAX_TILT_DEGREES = 9;

interface Pointer {
  x: number;
  y: number;
}

/**
 * The portrait. It tilts toward the pointer and a soft light follows it.
 * Nothing moves for visitors who ask for reduced motion.
 */
@Component({
  selector: 'app-profile-photo',
  template: `
    <figure class="photo" [style]="vars()" (pointermove)="move($event)" (pointerleave)="leave()">
      <img
        class="photo-img"
        src="portrait-640.jpg"
        srcset="portrait-320.jpg 320w, portrait-640.jpg 640w"
        sizes="(min-width: 800px) 320px, 220px"
        width="640"
        height="640"
        fetchpriority="high"
        [alt]="lang.t(alt)"
      />
      <span class="photo-light" aria-hidden="true"></span>
    </figure>
  `,
})
export class ProfilePhotoComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly alt = PORTRAIT_ALT;

  /** Pointer position inside the photo, from -1 (left or top) to 1 (right or bottom). */
  private readonly pointer = signal<Pointer | null>(null);

  protected readonly vars = computed(() => {
    const p = this.pointer();
    return {
      '--rx': `${p ? -p.y * MAX_TILT_DEGREES : 0}deg`,
      '--ry': `${p ? p.x * MAX_TILT_DEGREES : 0}deg`,
      '--mx': `${p ? (p.x + 1) * 50 : 50}%`,
      '--my': `${p ? (p.y + 1) * 50 : 30}%`,
      '--light': p ? '1' : '0',
    };
  });

  protected move(event: PointerEvent): void {
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    if (box.width === 0 || box.height === 0) {
      return;
    }

    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    this.pointer.set({
      x: clamp(((event.clientX - box.left) / box.width) * 2 - 1),
      y: clamp(((event.clientY - box.top) / box.height) * 2 - 1),
    });
  }

  protected leave(): void {
    this.pointer.set(null);
  }
}
