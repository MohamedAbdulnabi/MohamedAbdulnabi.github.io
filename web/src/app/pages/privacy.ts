import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRIVACY_POLICY } from '../content/privacy';
import { CONTACT } from '../content/profile';
import { IconComponent } from '../core/icon';
import { LanguageService } from '../core/language';

@Component({
  selector: 'app-privacy',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="container page narrow policy">
      <a class="icon-btn back-btn" routerLink="/" [attr.aria-label]="lang.t(policy.back)">
        <app-icon name="arrow-back" />
        <span class="tip" aria-hidden="true">{{ lang.t(policy.back) }}</span>
      </a>
      <h1>{{ lang.t(policy.title) }}</h1>
      <p class="period">{{ lang.t(policy.updated) }}</p>
      <p class="lead">{{ lang.t(policy.intro) }}</p>

      @for (section of policy.sections; track section.title.en) {
        <section class="policy-section">
          <h2>{{ lang.t(section.title) }}</h2>
          <p>
            {{ lang.t(section.text) }}
            @if (section.withEmail) {
              <a [href]="'mailto:' + email">{{ email }}</a>
            }
          </p>
        </section>
      }
    </article>
  `,
})
export class PrivacyComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly policy = PRIVACY_POLICY;
  protected readonly email = CONTACT.email;
}
