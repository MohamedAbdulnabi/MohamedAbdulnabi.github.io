import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TYPING_ROLES } from '../content/profile';
import { HeroComponent } from '../pages/hero';
import { RevealDirective } from './reveal';
import { ScrollSpy } from './scrollspy';

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

class FakeObserver {
  static instances: FakeObserver[] = [];
  observed: Element[] = [];
  disconnected = false;

  constructor(public callback: Callback) {
    FakeObserver.instances.push(this);
  }

  observe(element: Element) {
    this.observed.push(element);
  }

  disconnect() {
    this.disconnected = true;
  }
}

@Component({ selector: 'app-host', imports: [RevealDirective], template: `<p id="target" reveal>hello</p>` })
class HostComponent {}

describe('core', () => {
  beforeEach(() => {
    FakeObserver.instances = [];
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  describe('ScrollSpy', () => {
    it('marks the last visible section as active and clears on disconnect', () => {
      document.body.innerHTML = '<section id="about"></section><section id="skills"></section>';
      const spy = TestBed.inject(ScrollSpy);

      spy.observe(['about', 'skills', 'missing']);
      const observer = FakeObserver.instances[0];
      expect(observer.observed.map((e) => e.id)).toEqual(['about', 'skills']);

      observer.callback([
        { isIntersecting: true, target: document.getElementById('about')! },
        { isIntersecting: true, target: document.getElementById('skills')! },
      ]);
      expect(spy.active()).toBe('skills');

      spy.disconnect();
      expect(spy.active()).toBeNull();
      expect(observer.disconnected).toBe(true);
    });
  });

  describe('RevealDirective', () => {
    it('stays visible when the browser has no IntersectionObserver', () => {
      vi.stubGlobal('IntersectionObserver', undefined);
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      TestBed.tick();
      fixture.detectChanges();

      const el = fixture.nativeElement.querySelector('#target') as HTMLElement;
      expect(el.classList.contains('reveal')).toBe(false);
    });

    it('is armed after render and fades in once it scrolls into view', () => {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      TestBed.tick();
      fixture.detectChanges();

      const el = fixture.nativeElement.querySelector('#target') as HTMLElement;
      expect(el.classList.contains('reveal')).toBe(true);
      expect(el.classList.contains('in')).toBe(false);

      FakeObserver.instances.at(-1)!.callback([{ isIntersecting: true }]);
      fixture.detectChanges();
      expect(el.classList.contains('in')).toBe(true);
    });
  });

  describe('typing effect', () => {
    it('erases the first role, types the next one, and stops for reduced motion', () => {
      vi.useFakeTimers();
      const fixture = TestBed.createComponent(HeroComponent);
      fixture.detectChanges();
      TestBed.tick();

      const typed = () => (fixture.nativeElement as HTMLElement).querySelector('.typed')!.textContent;
      expect(typed()).toBe(TYPING_ROLES[0].en);

      vi.advanceTimersByTime(1500 + 45 * TYPING_ROLES[0].en.length + 85 * TYPING_ROLES[1].en.length + 200);
      fixture.detectChanges();
      expect(typed()).toBe(TYPING_ROLES[1].en);
    });

    it('does not move at all when the visitor prefers reduced motion', () => {
      vi.useFakeTimers();
      vi.stubGlobal('matchMedia', () => ({ matches: true }));
      const fixture = TestBed.createComponent(HeroComponent);
      fixture.detectChanges();
      TestBed.tick();

      vi.advanceTimersByTime(20000);
      fixture.detectChanges();

      expect((fixture.nativeElement as HTMLElement).querySelector('.typed')!.textContent).toBe(TYPING_ROLES[0].en);
    });
  });
});
