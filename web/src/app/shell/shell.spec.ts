import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BackToTopComponent, SHOW_AFTER } from './back-to-top';
import { CursorFxDirective } from './cursor-fx';
import { SocialLinksComponent } from './social-links';

describe('Social links', () => {
  it('shows seven icon links with readable names, and only web links open a new tab', async () => {
    await TestBed.configureTestingModule({ imports: [SocialLinksComponent] }).compileComponents();
    const fixture = TestBed.createComponent(SocialLinksComponent);
    fixture.detectChanges();
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('a.social-link'));

    expect(links.length).toBe(7);
    expect(links.every((a) => a.querySelector('app-icon svg'))).toBe(true);
    expect(links.every((a) => a.getAttribute('aria-label'))).toBe(true);

    const facebook = links.find((a) => a.dataset['brand'] === 'facebook')!;
    expect(facebook.href).toBe('https://www.facebook.com/MohamedAbdulnabiMobarak');
    expect(facebook.getAttribute('aria-label')).toBe('Facebook');
    expect(facebook.target).toBe('_blank');

    const whatsapp = links.find((a) => a.dataset['brand'] === 'whatsapp')!;
    expect(whatsapp.href).toMatch(/^https:\/\/wa\.me\/\d+$/);
    expect(whatsapp.target).toBe('_blank');
    expect(whatsapp.rel).toContain('noopener');

    const email = links.find((a) => a.dataset['brand'] === 'email')!;
    expect(email.href).toBe('mailto:engmohamedabdulnabi@gmail.com');
    expect(email.hasAttribute('target')).toBe(false);
  });
});

describe('Back to top', () => {
  let scrollY = 0;

  beforeEach(() => {
    scrollY = 0;
    vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => scrollY);
  });

  function scrollTo(y: number) {
    const frames: FrameRequestCallback[] = [];
    const raf = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb: FrameRequestCallback) => {
      frames.push(cb);
      return frames.length;
    });
    scrollY = y;
    window.dispatchEvent(new Event('scroll'));
    raf.mockRestore();
    frames.forEach((cb) => cb(0));
  }

  afterEach(() => vi.restoreAllMocks());

  async function create() {
    await TestBed.configureTestingModule({ imports: [BackToTopComponent] }).compileComponents();
    const fixture = TestBed.createComponent(BackToTopComponent);
    fixture.detectChanges();
    TestBed.tick();
    return { fixture, button: (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.to-top')! };
  }

  it('stays hidden and out of the tab order near the top of the page', async () => {
    const { button } = await create();

    expect(button.classList.contains('show')).toBe(false);
    expect(button.hasAttribute('inert')).toBe(true);
  });

  it('appears after scrolling down and scrolls back up when pressed', async () => {
    const { fixture, button } = await create();
    const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

    scrollTo(SHOW_AFTER + 1);
    await fixture.whenStable();

    expect(button.classList.contains('show')).toBe(true);
    expect(button.hasAttribute('inert')).toBe(false);

    button.click();
    expect(scroll).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
  });
});

describe('Cursor effects', () => {
  @Component({ template: '', hostDirectives: [CursorFxDirective] })
  class Host {}

  it('add nothing to the page without a mouse or when motion is reduced', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query }) as MediaQueryList);
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    TestBed.tick();

    expect(document.querySelector('.fx-dot, .fx-ring, .fx-trail')).toBeNull();
    expect(document.documentElement.classList.contains('fx-cursor')).toBe(false);
    vi.unstubAllGlobals();
  });

  async function withMouse() {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(pointer: fine)', media: query }) as MediaQueryList);
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    TestBed.tick();
    return fixture;
  }

  function placed(className: string, box: { left: number; top: number; width: number; height: number }): HTMLElement {
    const el = document.createElement('div');
    el.className = className;
    el.getBoundingClientRect = () => ({ ...box, x: box.left, y: box.top, right: box.left + box.width, bottom: box.top + box.height, toJSON: () => box });
    document.body.appendChild(el);
    return el;
  }

  function mouseMove(target: Element, clientX: number, clientY: number) {
    const event = new MouseEvent('pointermove', { clientX, clientY, bubbles: true });
    Object.defineProperty(event, 'pointerType', { value: 'mouse' });
    target.dispatchEvent(event);
  }

  afterEach(() => {
    vi.unstubAllGlobals();
    document.querySelectorAll('.card, .btn').forEach((el) => el.remove());
  });

  it('add the dot, ring and trail for a mouse, and remove them when the page goes away', async () => {
    const fixture = await withMouse();

    expect(document.querySelectorAll('.fx-dot, .fx-ring, .fx-trail').length).toBe(3);
    expect(document.documentElement.classList.contains('fx-cursor')).toBe(true);

    fixture.destroy();
    expect(document.querySelector('.fx-dot, .fx-ring, .fx-trail')).toBeNull();
    expect(document.documentElement.classList.contains('fx-cursor')).toBe(false);
  });

  it('tilt a card toward the pointer and level it again when the pointer leaves', async () => {
    const fixture = await withMouse();
    const card = placed('card', { left: 0, top: 0, width: 200, height: 100 });

    mouseMove(card, 200, 0);
    expect(card.style.getPropertyValue('--tilt-x')).toBe('5.00deg');
    expect(card.style.getPropertyValue('--tilt-y')).toBe('5.00deg');

    mouseMove(document.body, 500, 500);
    expect(card.style.getPropertyValue('--tilt-x')).toBe('');
    fixture.destroy();
  });

  it('pull a button a few pixels toward the pointer, never more than the limit', async () => {
    const fixture = await withMouse();
    const button = placed('btn', { left: 0, top: 0, width: 100, height: 40 });

    mouseMove(button, 60, 20);
    expect(button.style.translate).toBe('3.0px 0.0px');

    mouseMove(button, 100, 40);
    expect(button.style.translate).toBe('10.0px 6.0px');

    mouseMove(document.body, 500, 500);
    expect(button.style.translate).toBe('');
    fixture.destroy();
  });
});
