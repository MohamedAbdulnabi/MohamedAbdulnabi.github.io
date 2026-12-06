import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, inject, signal } from '@angular/core';
import { UI } from '../content/ui';
import { IconComponent } from '../core/icon';
import { LANGUAGES, Lang, LanguageService } from '../core/language';

/** A globe button that opens the list of languages. Arrow keys move through it, Escape closes it. */
@Component({
  selector: 'app-language-menu',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lang-menu',
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close(true)',
  },
  template: `
    <button
      type="button"
      class="icon-btn lang-trigger"
      aria-haspopup="menu"
      aria-controls="language-list"
      [attr.aria-expanded]="open()"
      [attr.aria-label]="lang.t(ui.language) + ': ' + lang.current().name"
      (click)="toggle()"
    >
      <app-icon name="globe" />
      <span class="code" aria-hidden="true">{{ lang.lang() }}</span>
      @if (!open()) {
        <span class="tip" aria-hidden="true">{{ lang.t(ui.language) }}</span>
      }
    </button>

    @if (open()) {
      <ul id="language-list" class="menu" role="menu" [attr.aria-label]="lang.t(ui.language)" (keydown)="onMenuKey($event)">
        @for (option of languages; track option.code) {
          <li role="none">
            <button
              type="button"
              role="menuitemradio"
              class="menu-item"
              [attr.aria-checked]="option.code === lang.lang()"
              [attr.lang]="option.code"
              (click)="choose(option.code)"
            >
              <span class="code" aria-hidden="true">{{ option.code }}</span>
              <span class="name" [attr.dir]="option.dir">{{ option.name }}</span>
              @if (option.code === lang.lang()) {
                <app-icon class="mark" name="check" />
              }
            </button>
          </li>
        }
      </ul>
    }
  `,
})
export class LanguageMenuComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI.tools;
  protected readonly languages = LANGUAGES;
  protected readonly open = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);

  toggle(): void {
    if (this.open()) {
      this.close(false);
      return;
    }
    this.open.set(true);
    afterNextRender(() => this.items().find((b) => b.getAttribute('aria-checked') === 'true')?.focus(), { injector: this.injector });
  }

  choose(code: Lang): void {
    this.lang.set(code);
    this.close(true);
  }

  close(returnFocus: boolean): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    if (returnFocus) {
      this.host.querySelector<HTMLButtonElement>('.lang-trigger')?.focus();
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.contains(event.target as Node)) {
      this.close(false);
    }
  }

  protected onMenuKey(event: KeyboardEvent): void {
    const items = this.items();
    const index = items.indexOf(this.host.ownerDocument.activeElement as HTMLButtonElement);
    const move: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 };
    if (event.key in move) {
      event.preventDefault();
      items[(move[event.key] + items.length) % items.length]?.focus();
    } else if (event.key === 'Tab') {
      this.close(false);
    }
  }

  private items(): HTMLButtonElement[] {
    return Array.from(this.host.querySelectorAll<HTMLButtonElement>('.menu-item'));
  }
}
