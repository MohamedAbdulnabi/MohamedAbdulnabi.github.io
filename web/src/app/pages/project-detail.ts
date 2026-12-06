import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projectBySlug } from '../content/profile';
import { UI } from '../content/ui';
import { IconComponent } from '../core/icon';
import { LanguageService } from '../core/language';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, IconComponent],
  template: `
    <section class="container page narrow">
      <a class="icon-btn back-btn" routerLink="/" fragment="projects" [attr.aria-label]="lang.t(ui.back)">
        <app-icon name="arrow-back" />
        <span class="tip" aria-hidden="true">{{ lang.t(ui.back) }}</span>
      </a>

      @if (project(); as p) {
        @if (p.period; as period) {
          <p class="period">{{ lang.t(period) }}</p>
        }
        <h1>{{ lang.t(p.title) }}</h1>
        <p class="lead">{{ lang.t(p.tagline) }}</p>
        <p>{{ lang.t(p.description) }}</p>

        <h2>{{ lang.t(ui.whatItDoes) }}</h2>
        <ul class="points">
          @for (item of p.highlights; track $index) {
            <li>{{ lang.t(item) }}</li>
          }
        </ul>

        @if (p.images; as images) {
          @if (images.length > 0) {
            <h2>{{ lang.t(ui.screens) }}</h2>
            <div class="shots">
              @for (image of images; track image; let i = $index) {
                <img [src]="image" [alt]="lang.t(p.title) + ' ' + (i + 1)" loading="lazy" />
              }
            </div>
          }
        }

        <h2>{{ lang.t(ui.builtWith) }}</h2>
        <ul class="chips">
          @for (item of p.stack; track item) {
            <li>{{ item }}</li>
          }
        </ul>

        @if (p.repo; as repo) {
          <p class="after"><a class="btn primary" [href]="repo" rel="noopener" target="_blank">{{ lang.t(ui.viewCode) }}</a></p>
        } @else {
          <p class="notice info after">{{ lang.t(ui.privateNote) }}</p>
        }
      } @else {
        <h1>404</h1>
        <p>{{ lang.t(ui.notFound) }}</p>
      }
    </section>
  `,
})
export class ProjectDetailComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI.project;

  /** Bound from the route parameter. */
  readonly slug = input<string>();
  protected readonly project = computed(() => projectBySlug(this.slug()));
}
