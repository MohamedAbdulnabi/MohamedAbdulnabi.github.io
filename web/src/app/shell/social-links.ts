import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { SOCIAL_LINKS, SocialLink } from '../content/profile';
import { UI } from '../content/ui';
import { IconComponent } from '../core/icon';
import { LanguageService } from '../core/language';

/** The row of contact icons. Each one names itself in a tooltip and in its accessible label. */
@Component({
  selector: 'app-social-links',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="social" [class.tips-up]="tipsUp()" [attr.aria-label]="lang.t(ui.label)">
      @for (link of links; track link.icon) {
        <li>
          <a
            class="social-link"
            [attr.data-brand]="link.icon"
            [href]="link.href"
            [attr.target]="external(link) ? '_blank' : null"
            [attr.rel]="external(link) ? 'noopener noreferrer' : null"
            [attr.aria-label]="label(link)"
          >
            <app-icon [name]="link.icon" />
            <span class="tip" aria-hidden="true">{{ label(link) }}</span>
          </a>
        </li>
      }
    </ul>
  `,
})
export class SocialLinksComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI.social;
  protected readonly links = SOCIAL_LINKS;

  /** Show the tooltips above the icons, for rows near the bottom of the page. */
  readonly tipsUp = input(false);

  protected label(link: SocialLink): string {
    return typeof link.label === 'string' ? link.label : this.lang.t(link.label);
  }

  protected external(link: SocialLink): boolean {
    return link.href.startsWith('http');
  }
}
