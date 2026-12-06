import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { PRIVACY_POLICY } from '../content/privacy';
import { ABOUT_PHOTO, CONTACT, PROJECTS, SKILL_GROUPS, STATS, TYPING_ROLES } from '../content/profile';
import { LanguageService } from '../core/language';
import { HeroComponent } from './hero';
import { HomeComponent } from './home';
import { PrivacyComponent } from './privacy';
import { ProjectDetailComponent } from './project-detail';

describe('pages', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] }),
  );

  function home() {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('home has every section the header links to, in order', () => {
    const { root } = home();
    const ids = Array.from(root.querySelectorAll('section[id]')).map((s) => s.id);

    expect(ids).toEqual(['home', 'about', 'services', 'skills', 'projects', 'experience', 'contact']);
  });

  it('the hero introduces me, names the first typed role in full and shows the stats', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent).toContain('Mohamed Abdulnabi');
    expect(root.querySelector('.typed')?.textContent).toBe(TYPING_ROLES[0].en);
    expect(Array.from(root.querySelectorAll('.stat strong')).map((s) => s.textContent)).toEqual(STATS.map((s) => s.value));
  });

  it('the typed role switches language at once instead of finishing in the old one', () => {
    vi.useFakeTimers();
    const language = TestBed.inject(LanguageService);
    try {
      const fixture = TestBed.createComponent(HeroComponent);
      fixture.detectChanges();
      TestBed.tick();
      const typed = () => (fixture.nativeElement as HTMLElement).querySelector('.typed')?.textContent;

      vi.advanceTimersByTime(1500 + 45 * 3);
      fixture.detectChanges();
      const partial = typed() ?? '';
      expect(partial.length).toBeGreaterThan(0);
      expect(partial.length).toBeLessThan(TYPING_ROLES[0].en.length);
      expect(TYPING_ROLES[0].en.startsWith(partial)).toBe(true);

      language.set('ar');
      TestBed.tick();
      expect(typed()).toBe(TYPING_ROLES[0].ar);
    } finally {
      language.set('en');
      TestBed.tick();
      vi.useRealTimers();
    }
  });

  it('the hero shows no phone number and no CV button until they are configured', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    expect(CONTACT.phone).toBeNull();
    expect(CONTACT.cvUrl).toBeNull();
    expect(root.textContent).not.toContain('+20');
    expect(root.querySelector('a[download]')).toBeNull();
    expect(root.querySelector('a[href^="mailto:"]')?.textContent).toContain(CONTACT.email);
  });

  it('every project starts visible and the tabs filter them', () => {
    const { fixture, root } = home();
    const count = () => root.querySelectorAll('[data-group="projects"] app-project-card').length;
    const tab = (label: string) => Array.from(root.querySelectorAll<HTMLButtonElement>('.tab')).find((t) => t.textContent?.trim() === label)!;

    expect(count()).toBe(PROJECTS.length);

    tab('Professional work').click();
    fixture.detectChanges();
    expect(count()).toBe(4);
    expect(root.querySelector('.note')?.textContent).toContain('belongs to my employer');

    tab('Open projects').click();
    fixture.detectChanges();
    expect(count()).toBe(2);

    tab('All').click();
    fixture.detectChanges();
    expect(count()).toBe(PROJECTS.length);
  });

  it('cards link to their project pages', () => {
    const { root } = home();
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('app-project-card a.more')).map((a) => a.getAttribute('href'));

    expect(links).toEqual(PROJECTS.map((p) => `/projects/${p.slug}`));
  });

  it('the About section shows the portrait with a description in the current language', () => {
    const { root } = home();
    const img = root.querySelector<HTMLImageElement>('img.about-photo');

    expect(img?.getAttribute('src')).toBe(ABOUT_PHOTO);
    expect(img?.alt).toBe('Mohamed Abdulnabi in a burgundy sweater, wearing a watch');
    expect(img?.getAttribute('width')).toBe('800');
    expect(img?.getAttribute('height')).toBe('1000');
  });

  it('home shows three services, a count per skill group and the month-by-month timeline', () => {
    const { root } = home();

    expect(root.querySelectorAll('.service').length).toBe(3);
    expect(Array.from(root.querySelectorAll('.count')).every((c) => /^\d{2}$/.test(c.textContent!.trim()))).toBe(true);
    expect(root.querySelectorAll('.timeline li').length).toBe(8);
    expect(root.querySelector('.timeline li')?.textContent).toContain('Feb 2026');
  });

  it('project detail renders the project chosen by the route slug', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentRef.setInput('slug', 'universal-report-engine');
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent).toContain('Universal Report Engine');
    expect(root.querySelectorAll('.points li').length).toBeGreaterThan(0);
    expect(root.querySelector<HTMLAnchorElement>('a.btn')?.href).toContain('github.com/MohamedAbdulnabi/universal-report-engine');
  });

  it('work projects show their period and no code link, only a note that the code is private', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentRef.setInput('slug', 'reports-center-angular');
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('.period')?.textContent).toContain('Oct – Nov 2026');
    expect(root.textContent).toContain("working with the company's API");
    expect(root.querySelector('a.btn')).toBeNull();
    expect(root.querySelector('.notice.info')?.textContent).toContain('belongs to my employer');
  });

  it('no project text claims the API work as mine', () => {
    const all = PROJECTS.flatMap((p) => [p.tagline.en, p.description.en, ...p.highlights.map((h) => h.en)]).join(' ');

    expect(all).not.toMatch(/I built the (API|endpoints)/i);
    expect(all).not.toMatch(/endpoints/i);
    expect(PROJECTS.find((p) => p.slug === 'reports-center-angular')!.description.en).toContain('I built the front end');
  });

  it('project detail shows a not-found message for an unknown slug', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentRef.setInput('slug', 'nope');
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('This project does not exist.');
  });

  it('the privacy policy lists its sections and ends the contact section with my email address', () => {
    const fixture = TestBed.createComponent(PrivacyComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent).toBe('Privacy Policy');
    expect(Array.from(root.querySelectorAll('h2')).map((h) => h.textContent)).toEqual(PRIVACY_POLICY.sections.map((s) => s.title.en));
    expect(root.querySelectorAll('a[href^="mailto:"]').length).toBe(1);
    expect(root.querySelector('a[href^="mailto:"]')?.textContent).toBe(CONTACT.email);
    expect(root.textContent).toContain('sets no cookies');
  });

  it('the privacy policy follows the chosen language', () => {
    const language = TestBed.inject(LanguageService);
    const fixture = TestBed.createComponent(PrivacyComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    try {
      language.set('de');
      TestBed.tick();
      expect(root.querySelector('h1')?.textContent).toBe('Datenschutzerklärung');

      language.set('ar');
      TestBed.tick();
      expect(root.querySelector('h1')?.textContent).toBe('سياسة الخصوصية');
    } finally {
      language.set('en');
      TestBed.tick();
    }
  });

  it('the moving strip under the hero shows every skill twice for a seamless loop, hidden from screen readers', () => {
    const { root } = home();
    const strip = root.querySelector('.marquee')!;
    const groups = Array.from(strip.querySelectorAll('.marquee-group')).map((g) => Array.from(g.querySelectorAll('li')).map((li) => li.textContent));
    const skills = SKILL_GROUPS.flatMap((g) => g.items);

    expect(strip.getAttribute('aria-hidden')).toBe('true');
    expect(groups).toEqual([skills, skills]);
  });

  it('project detail shows screenshots only when the project has some', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentRef.setInput('slug', 'universal-report-console');
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('.shots')).toBeNull();
  });
});
