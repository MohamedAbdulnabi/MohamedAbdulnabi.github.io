import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LanguageService } from './core/language';
import { ThemeService } from './core/theme';

describe('App shell', () => {
  async function create() {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  afterEach(() => {
    TestBed.inject(LanguageService).set('en');
    TestBed.tick();
  });

  function openMenu(fixture: { detectChanges(): void }, root: HTMLElement) {
    root.querySelector<HTMLButtonElement>('.lang-trigger')!.click();
    fixture.detectChanges();
    TestBed.tick();
  }

  function pick(fixture: { detectChanges(): void }, root: HTMLElement, code: string) {
    root.querySelector<HTMLButtonElement>(`.menu-item[lang="${code}"]`)!.click();
    fixture.detectChanges();
    TestBed.tick();
  }

  it('shows the six main links and a skip link', async () => {
    const { root } = await create();

    const links = Array.from(root.querySelectorAll('nav a')).map((a) => a.textContent?.trim());
    expect(links).toEqual(['Home', 'About', 'Services', 'Skills', 'Projects', 'Contact']);
    expect(root.querySelector('a.skip')?.getAttribute('href')).toBe('#main');
  });

  it('the language menu lists the four languages in their own names and marks the current one', async () => {
    const { fixture, root } = await create();
    const trigger = root.querySelector<HTMLButtonElement>('.lang-trigger')!;

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(root.querySelector('.menu')).toBeNull();

    openMenu(fixture, root);

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const items = Array.from(root.querySelectorAll<HTMLButtonElement>('.menu-item'));
    expect(items.map((i) => i.querySelector('.name')?.textContent)).toEqual(['English', 'العربية', 'Français', 'Deutsch']);
    expect(items.filter((i) => i.getAttribute('aria-checked') === 'true').map((i) => i.lang)).toEqual(['en']);
  });

  it('switches to Arabic with right-to-left direction, then to French and German left-to-right', async () => {
    const { fixture, root } = await create();
    const language = TestBed.inject(LanguageService);
    const firstNav = () => root.querySelector('nav a')?.textContent?.trim();

    openMenu(fixture, root);
    pick(fixture, root, 'ar');
    expect(language.lang()).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ar');
    expect(firstNav()).toBe('الرئيسية');
    expect(root.querySelector('.menu')).toBeNull();

    openMenu(fixture, root);
    pick(fixture, root, 'fr');
    expect(document.documentElement.dir).toBe('ltr');
    expect(firstNav()).toBe('Accueil');
    expect(root.querySelector('.site-footer a[href="/privacy"]')?.textContent?.trim()).toBe('Politique de confidentialité');

    openMenu(fixture, root);
    pick(fixture, root, 'de');
    expect(document.documentElement.lang).toBe('de');
    expect(firstNav()).toBe('Start');
  });

  it('closes the language menu with Escape and on a click outside it', async () => {
    const { fixture, root } = await create();

    openMenu(fixture, root);
    root.querySelector('.menu')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(root.querySelector('.menu')).toBeNull();

    openMenu(fixture, root);
    document.body.click();
    fixture.detectChanges();
    expect(root.querySelector('.menu')).toBeNull();
  });

  it('the theme button is an icon whose label names the mode it switches to', async () => {
    const { fixture, root } = await create();
    const theme = TestBed.inject(ThemeService);
    const button = root.querySelector<HTMLButtonElement>('.theme-toggle')!;

    expect(button.textContent?.trim()).toBe('Dark mode');
    expect(button.getAttribute('aria-label')).toBe('Dark mode');
    expect(button.querySelectorAll('app-icon svg').length).toBe(2);

    button.click();
    fixture.detectChanges();
    TestBed.tick();

    expect(theme.dark()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Light mode');

    theme.toggle();
    TestBed.tick();
  });

  it('starts in dark mode when the script in index.html chose it before the first paint', async () => {
    document.documentElement.classList.add('dark');
    try {
      const { root } = await create();

      expect(TestBed.inject(ThemeService).dark()).toBe(true);
      expect(root.querySelector('.theme-toggle')?.getAttribute('aria-label')).toBe('Light mode');
    } finally {
      TestBed.inject(ThemeService).dark.set(false);
      TestBed.tick();
    }
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('section links stop below the sticky header instead of under it', async () => {
    const { root } = await create();
    const header = root.querySelector<HTMLElement>('.site-header')!;
    header.getBoundingClientRect = () => ({ height: 64 }) as DOMRect;
    const section = document.createElement('section');
    section.id = 'target-section';
    section.getBoundingClientRect = () => ({ top: 500, left: 0 }) as DOMRect;
    document.body.appendChild(section);
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    try {
      TestBed.inject(ViewportScroller).scrollToAnchor('target-section');
      expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 500 - 64 }));
    } finally {
      section.remove();
      scrollTo.mockRestore();
    }
  });

  it('the name carries a decorative dot that screen readers skip', async () => {
    const { root } = await create();
    const dot = root.querySelector('.brand .dot')!;

    expect(dot.getAttribute('aria-hidden')).toBe('true');
    expect(root.querySelector('.brand')?.textContent?.trim()).toBe('Mohamed Abdulnabi');
  });

  it('the footer shows the contact icons with names, and the page has a back-to-top button', async () => {
    const { root } = await create();
    const labels = Array.from(root.querySelectorAll('.site-footer .social-link')).map((a) => a.getAttribute('aria-label'));

    expect(labels).toEqual(['GitHub', 'LinkedIn', 'Facebook', 'WhatsApp', 'Email', 'LeetCode', 'Codeforces']);
    expect(root.querySelector('.to-top')?.getAttribute('aria-label')).toBe('Back to top');
  });

  it('the footer links to the privacy policy, and my name opens my Facebook page', async () => {
    const { fixture, root } = await create();
    const footer = root.querySelector('.site-footer')!;
    const owner = footer.querySelector<HTMLAnchorElement>('a.owner')!;

    expect(footer.textContent).not.toContain('Built with');
    expect(footer.querySelector('a[href="/privacy"]')?.textContent?.trim()).toBe('Privacy Policy');
    expect(owner.textContent?.trim()).toBe('Mohamed Abdulnabi');
    expect(owner.href).toBe('https://www.facebook.com/MohamedAbdulnabiMobarak');
    expect(owner.target).toBe('_blank');
    expect(owner.rel).toContain('noopener');
    expect(owner.getAttribute('aria-label')).toBe('Mohamed Abdulnabi on Facebook');
    expect(footer.textContent).toContain(`© ${new Date().getFullYear()}`);

    openMenu(fixture, root);
    pick(fixture, root, 'ar');
    expect(owner.textContent?.trim()).toBe('محمد عبد النبي');
    expect(owner.getAttribute('aria-label')).toBe('محمد عبد النبي على فيسبوك');
  });
});
