import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { UI } from '../content/ui';
import { IconComponent } from '../core/icon';
import { LanguageService } from '../core/language';
import { ThemeService } from '../core/theme';

/** A sun and a moon that swap places. The tooltip names what a click will switch to. */
@Component({
  selector: 'app-theme-toggle',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="icon-btn theme-toggle"
      [attr.aria-label]="label()"
      (click)="theme.toggle()"
    >
      <span class="swap" aria-hidden="true">
        <app-icon class="sun" name="sun" />
        <app-icon class="moon" name="moon" />
      </span>
      <span class="tip" aria-hidden="true">{{ label() }}</span>
    </button>
  `,
})
export class ThemeToggleComponent {
  protected readonly theme = inject(ThemeService);
  private readonly lang = inject(LanguageService);

  protected readonly label = computed(() => this.lang.t(this.theme.dark() ? UI.tools.light : UI.tools.dark));
}
