import { ViewportScroller } from '@angular/common';
import { Component, DOCUMENT, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PROFILE } from './content/profile';
import { UI } from './content/ui';
import { LanguageService } from './core/language';
import { ScrollSpy } from './core/scrollspy';
import { BackToTopComponent } from './shell/back-to-top';
import { CursorFxDirective } from './shell/cursor-fx';
import { LanguageMenuComponent } from './shell/language-menu';
import { SocialLinksComponent } from './shell/social-links';
import { ThemeToggleComponent } from './shell/theme-toggle';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, ThemeToggleComponent, LanguageMenuComponent, SocialLinksComponent, BackToTopComponent],
  hostDirectives: [CursorFxDirective],
  templateUrl: './app.html',
})
export class App {
  protected readonly lang = inject(LanguageService);
  protected readonly spy = inject(ScrollSpy);
  protected readonly ui = UI;
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();

  protected readonly links = [
    { id: 'home', label: UI.nav.home },
    { id: 'about', label: UI.nav.about },
    { id: 'services', label: UI.nav.services },
    { id: 'skills', label: UI.nav.skills },
    { id: 'projects', label: UI.nav.projects },
    { id: 'contact', label: UI.nav.contact },
  ] as const;

  constructor() {
    // Section links stop just below the sticky header instead of under it. Its height changes on small screens.
    const document = inject(DOCUMENT);
    inject(ViewportScroller).setOffset(() => [0, document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0]);
  }
}
