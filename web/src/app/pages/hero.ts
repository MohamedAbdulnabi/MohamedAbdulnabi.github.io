import { DestroyRef, Component, ElementRef, afterNextRender, effect, inject, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, PROFILE, STATS, TYPING_ROLES } from '../content/profile';
import { UI } from '../content/ui';
import { LanguageService } from '../core/language';
import { SocialLinksComponent } from '../shell/social-links';
import { ProfilePhotoComponent } from './profile-photo';

const TYPE_MS = 85;
const ERASE_MS = 45;
const HOLD_MS = 1500;
const COUNT_MS = 1400;

@Component({
  selector: 'app-hero',
  imports: [RouterLink, ProfilePhotoComponent, SocialLinksComponent],
  template: `
    <section id="home" class="hero container hero-grid">
      <div class="hero-bg" aria-hidden="true">
        <span class="blob b1"></span>
        <span class="blob b2"></span>
        <span class="blob b3"></span>
        <span class="dots"></span>
        @for (spark of sparks; track $index; let odd = $odd) {
          <span
            class="spark"
            [class.alt]="odd"
            [style.inset-inline-start.%]="spark.x"
            [style.inset-block-start.%]="spark.y"
            [style.width.px]="spark.size"
            [style.animation-delay.s]="spark.delay"
          ></span>
        }
      </div>
      <div class="hero-text">
        <p class="eyebrow">{{ lang.t(ui.hero.greeting) }}</p>
        <h1 class="hero-name">{{ lang.t(profile.name) }}</h1>
        <p class="role" aria-live="off">
          <span class="role-lead">{{ lang.t(ui.hero.andIm) }}</span>
          <span class="typed">{{ typed() }}</span><span class="cursor" aria-hidden="true"></span>
        </p>
        <p class="lead">{{ lang.t(profile.summary) }}</p>

        <dl class="facts">
          <div>
            <dt>{{ lang.t(ui.hero.email) }}</dt>
            <dd><a [href]="'mailto:' + contact.email">{{ contact.email }}</a></dd>
          </div>
          @if (contact.phone; as phone) {
            <div>
              <dt>{{ lang.t(ui.hero.phone) }}</dt>
              <dd dir="ltr">{{ phone }}</dd>
            </div>
          }
          <div>
            <dt>{{ lang.t(ui.hero.basedIn) }}</dt>
            <dd>{{ lang.t(profile.location) }}</dd>
          </div>
        </dl>

        <div class="actions">
          @if (contact.cvUrl; as cv) {
            <a class="btn primary" [href]="cv" download>{{ lang.t(ui.hero.downloadCv) }}</a>
          }
          <a class="btn" [class.primary]="!contact.cvUrl" routerLink="/" fragment="projects">{{ lang.t(ui.hero.viewProjects) }}</a>
        </div>

        <app-social-links class="hero-social" />
      </div>

      <app-profile-photo class="hero-photo" />
    </section>

    <section class="container stats" [attr.aria-label]="lang.t(ui.hero.stats)">
      @for (stat of stats; track stat.label.en; let i = $index) {
        <div class="stat">
          <strong>{{ shown()[i] }}</strong>
          <span>{{ lang.t(stat.label) }}</span>
        </div>
      }
    </section>
  `,
})
export class HeroComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly profile = PROFILE;
  protected readonly contact = CONTACT;
  protected readonly stats = STATS;
  /** Small stars that twinkle behind the hero: position in percent, size in pixels, start delay in seconds. */
  protected readonly sparks = [
    { x: 44, y: 18, size: 14, delay: 0 },
    { x: 30, y: 64, size: 9, delay: 1.1 },
    { x: 58, y: 9, size: 8, delay: 2.3 },
    { x: 86, y: 72, size: 12, delay: 0.6 },
    { x: 12, y: 30, size: 10, delay: 3 },
    { x: 68, y: 88, size: 8, delay: 1.8 },
    { x: 93, y: 20, size: 11, delay: 2.7 },
  ] as const;

  /** The prerendered page shows the first role in full, so the text never starts empty. */
  protected readonly typed = signal(TYPING_ROLES[0].en);

  /** The numbers as shown. They start at their final values and count up once the stats scroll into view. */
  protected readonly shown = signal<readonly string[]>(STATS.map((s) => s.value));

  constructor() {
    const destroyRef = inject(DestroyRef);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    let restart: (() => void) | null = null;
    effect(() => {
      this.lang.lang();
      untracked(() => restart?.());
    });

    afterNextRender(() => {
      const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        restart = () => this.typed.set(this.lang.t(TYPING_ROLES[0]));
        restart();
        return;
      }

      this.countUpWhenVisible(host.querySelector('.stats'), destroyRef);

      let timer: ReturnType<typeof setTimeout>;
      // Role 0 is already on screen, so the first thing to type is role 1.
      let index = 1;
      let erasing = true;

      // Shows the role on screen in full, in the current language, then carries on from there.
      restart = () => {
        clearTimeout(timer);
        const onScreen = erasing ? (index - 1 + TYPING_ROLES.length) % TYPING_ROLES.length : index;
        this.typed.set(this.lang.t(TYPING_ROLES[onScreen]));
        index = (onScreen + 1) % TYPING_ROLES.length;
        erasing = true;
        timer = setTimeout(step, HOLD_MS);
      };

      const step = () => {
        const full = this.lang.t(TYPING_ROLES[index]);
        const current = this.typed();

        if (erasing) {
          if (current.length > 0) {
            this.typed.set(current.slice(0, -1));
            timer = setTimeout(step, ERASE_MS);
            return;
          }
          erasing = false;
        }

        if (current.length < full.length) {
          this.typed.set(full.slice(0, current.length + 1));
          timer = setTimeout(step, TYPE_MS);
          return;
        }

        index = (index + 1) % TYPING_ROLES.length;
        erasing = true;
        timer = setTimeout(step, HOLD_MS);
      };

      restart();
      destroyRef.onDestroy(() => {
        restart = null;
        clearTimeout(timer);
      });
    });
  }

  private countUpWhenVisible(target: Element | null, destroyRef: DestroyRef): void {
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const parts = STATS.map((s) => /^(\d+)(.*)$/.exec(s.value));
    let frame = 0;

    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / COUNT_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        this.shown.set(STATS.map((s, i) => (parts[i] ? `${Math.round(Number(parts[i]![1]) * eased)}${parts[i]![2]}` : s.value)));
        if (t < 1) {
          frame = requestAnimationFrame(step);
        }
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(target);
    destroyRef.onDestroy(() => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    });
  }
}
