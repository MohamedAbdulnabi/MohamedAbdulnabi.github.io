import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../core/language';
import { ProfilePhotoComponent } from './profile-photo';

describe('ProfilePhotoComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(ProfilePhotoComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const figure = root.querySelector('figure')!;
    // jsdom has no layout, so give the photo a 200 by 200 box at the origin.
    vi.spyOn(figure, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 200, height: 200, right: 200, bottom: 200, x: 0, y: 0 } as DOMRect);
    return { fixture, root, figure };
  }

  function point(figure: HTMLElement, clientX: number, clientY: number) {
    figure.dispatchEvent(new MouseEvent('pointermove', { clientX, clientY, bubbles: true }));
  }

  afterEach(() => vi.unstubAllGlobals());

  it('describes the photo in the current language', () => {
    const { fixture, root } = setup();
    expect(root.querySelector('img')?.alt).toBe('Portrait of Mohamed Abdulnabi');

    TestBed.inject(LanguageService).set('ar');
    fixture.detectChanges();
    expect(root.querySelector('img')?.alt).toBe('صورة محمد عبد النبي');
  });

  it('serves a small and a large file so phones do not download the big one', () => {
    const { root } = setup();
    const img = root.querySelector('img')!;

    expect(img.getAttribute('srcset')).toContain('portrait-320.jpg 320w');
    expect(img.getAttribute('srcset')).toContain('portrait-640.jpg 640w');
    expect(img.getAttribute('width')).toBe('640');
  });

  it('tilts toward the pointer and shines a light there', () => {
    const { fixture, figure } = setup();

    point(figure, 200, 0);
    fixture.detectChanges();

    expect(figure.style.getPropertyValue('--ry')).toBe('9deg');
    expect(figure.style.getPropertyValue('--rx')).toBe('9deg');
    expect(figure.style.getPropertyValue('--mx')).toBe('100%');
    expect(figure.style.getPropertyValue('--light')).toBe('1');
  });

  it('returns to rest when the pointer leaves', () => {
    const { fixture, figure } = setup();

    point(figure, 150, 150);
    fixture.detectChanges();
    figure.dispatchEvent(new Event('pointerleave'));
    fixture.detectChanges();

    expect(figure.style.getPropertyValue('--ry')).toBe('0deg');
    expect(figure.style.getPropertyValue('--light')).toBe('0');
  });

  it('stays still for visitors who prefer reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const { fixture, figure } = setup();

    point(figure, 200, 200);
    fixture.detectChanges();

    expect(figure.style.getPropertyValue('--ry')).toBe('0deg');
  });
});
