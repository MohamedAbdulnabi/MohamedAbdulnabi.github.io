import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UI } from '../content/ui';
import { Project } from '../content/profile';
import { LanguageService } from '../core/language';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
    <article class="card">
      @if (project().period; as period) {
        <p class="period">{{ lang.t(period) }}</p>
      }
      <h3>{{ lang.t(project().title) }}</h3>
      <p>{{ lang.t(project().tagline) }}</p>
      <ul class="chips" aria-label="stack">
        @for (item of project().stack; track item) {
          <li>{{ item }}</li>
        }
      </ul>
      <a class="more" [routerLink]="['/projects', project().slug]">{{ lang.t(ui.read) }}</a>
    </article>
  `,
})
export class ProjectCardComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI.project;
  readonly project = input.required<Project>();
}
