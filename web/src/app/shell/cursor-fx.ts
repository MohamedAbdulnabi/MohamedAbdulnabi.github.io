import { DOCUMENT, DestroyRef, Directive, afterNextRender, inject } from '@angular/core';

/** Things the ring grows around when the pointer is over them. */
const INTERACTIVE = 'a, button, [role="menuitemradio"], label, summary, .card, .stat';
/** Things that keep the normal text cursor. */
const TEXT = 'input, textarea, [contenteditable="true"]';
/** Things that get a light following the pointer. */
const SPOTLIT = '.card, .stat, .btn';
/** Things that lean toward the pointer in 3D. */
const TILTED = '.card';
/** Things that drift a few pixels toward the pointer, like a magnet. */
const MAGNETIC = '.btn, .social-link, .icon-btn, .to-top.show';

const MAX_PARTICLES = 70;
const MAX_TILT_DEGREES = 5;
const MAGNET_PULL = 0.3;
const MAGNET_MAX_PX = 10;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  ttl: number;
  size: number;
  color: string;
}

export function cursorEffectsWanted(): boolean {
  return (
    typeof matchMedia === 'function' &&
    matchMedia('(pointer: fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Pointer effects for mouse users: a dot that sits exactly on the pointer, a ring that follows it smoothly,
 * a short trail of glowing particles, and a light on cards and buttons under the pointer.
 * Nothing runs on touch screens or for visitors who prefer reduced motion.
 */
@Directive({ selector: '[cursorFx]' })
export class CursorFxDirective {
  constructor() {
    const document = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!cursorEffectsWanted()) {
        return;
      }

      const root = document.documentElement;
      const dot = document.createElement('div');
      const ring = document.createElement('div');
      const canvas = document.createElement('canvas');
      dot.className = 'fx-dot';
      ring.className = 'fx-ring';
      canvas.className = 'fx-trail';
      for (const el of [canvas, ring, dot]) {
        el.setAttribute('aria-hidden', 'true');
        document.body.appendChild(el);
      }
      root.classList.add('fx-cursor');

      const ctx = canvas.getContext('2d');
      const particles: Particle[] = [];
      let colors = readColors();
      let width = 0;
      let height = 0;
      let ratio = 1;

      const pointer = { x: -100, y: -100 };
      const ringPos = { x: -100, y: -100 };
      const last = { x: -100, y: -100 };
      let frame = 0;
      let previous = 0;
      let lastSpot: HTMLElement | null = null;
      let lastTilt: HTMLElement | null = null;
      let lastMagnet: HTMLElement | null = null;
      const magnetOffset = { x: 0, y: 0 };

      const clearTilt = (el: HTMLElement | null) => {
        el?.style.removeProperty('--tilt-x');
        el?.style.removeProperty('--tilt-y');
      };
      const clearMagnet = (el: HTMLElement | null) => {
        if (el) {
          el.style.translate = '';
        }
        magnetOffset.x = 0;
        magnetOffset.y = 0;
      };

      function readColors(): string[] {
        const style = getComputedStyle(root);
        return [style.getPropertyValue('--accent').trim() || '#2fd3bf', style.getPropertyValue('--highlight').trim() || '#ffb84d'];
      }

      const resize = () => {
        ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
      };

      const spawn = (x: number, y: number, count: number) => {
        for (let i = 0; i < count; i++) {
          if (particles.length >= MAX_PARTICLES) {
            particles.shift();
          }
          const angle = Math.random() * Math.PI * 2;
          const speed = 10 + Math.random() * 30;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 12,
            life: 0,
            ttl: 0.45 + Math.random() * 0.45,
            size: 1.5 + Math.random() * 2.5,
            color: colors[Math.random() < 0.6 ? 0 : 1],
          });
        }
      };

      const tick = (time: number) => {
        const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 0.016;
        previous = time;

        ringPos.x += (pointer.x - ringPos.x) * 0.2;
        ringPos.y += (pointer.y - ringPos.y) * 0.2;
        ring.style.translate = `${ringPos.x}px ${ringPos.y}px`;

        if (ctx) {
          ctx.clearRect(0, 0, width, height);
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.life += dt;
            if (p.life >= p.ttl) {
              particles.splice(i, 1);
              continue;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.94;
            p.vy *= 0.94;
            const t = 1 - p.life / p.ttl;
            ctx.globalAlpha = t * 0.85;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }

        const settled = Math.abs(pointer.x - ringPos.x) < 0.3 && Math.abs(pointer.y - ringPos.y) < 0.3;
        if (settled && particles.length === 0) {
          frame = 0;
          previous = 0;
          return;
        }
        frame = requestAnimationFrame(tick);
      };

      const wake = () => {
        if (!frame) {
          frame = requestAnimationFrame(tick);
        }
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') {
          return;
        }
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        dot.style.translate = `${pointer.x}px ${pointer.y}px`;
        root.classList.add('fx-visible');

        const distance = Math.hypot(pointer.x - last.x, pointer.y - last.y);
        if (distance > 7) {
          spawn(pointer.x, pointer.y, Math.min(3, Math.ceil(distance / 14)));
          last.x = pointer.x;
          last.y = pointer.y;
        }

        const target = event.target instanceof Element ? event.target : null;
        const spot = target?.closest<HTMLElement>(SPOTLIT) ?? null;
        if (spot) {
          const box = spot.getBoundingClientRect();
          spot.style.setProperty('--mx', `${event.clientX - box.left}px`);
          spot.style.setProperty('--my', `${event.clientY - box.top}px`);
        }
        if (lastSpot && lastSpot !== spot) {
          lastSpot.style.removeProperty('--mx');
          lastSpot.style.removeProperty('--my');
        }
        lastSpot = spot;

        const tilt = target?.closest<HTMLElement>(TILTED) ?? null;
        if (lastTilt !== tilt) {
          clearTilt(lastTilt);
          lastTilt = tilt;
        }
        const tiltBox = tilt?.getBoundingClientRect();
        if (tilt && tiltBox && tiltBox.width > 0 && tiltBox.height > 0) {
          const box = tiltBox;
          const nx = ((event.clientX - box.left) / box.width) * 2 - 1;
          const ny = ((event.clientY - box.top) / box.height) * 2 - 1;
          tilt.style.setProperty('--tilt-x', `${(-ny * MAX_TILT_DEGREES).toFixed(2)}deg`);
          tilt.style.setProperty('--tilt-y', `${(nx * MAX_TILT_DEGREES).toFixed(2)}deg`);
        }

        const magnet = target?.closest<HTMLElement>(MAGNETIC) ?? null;
        if (lastMagnet !== magnet) {
          clearMagnet(lastMagnet);
          lastMagnet = magnet;
        }
        if (magnet) {
          // The box already includes the current pull, so take it out to find the resting centre.
          const box = magnet.getBoundingClientRect();
          const cx = box.left + box.width / 2 - magnetOffset.x;
          const cy = box.top + box.height / 2 - magnetOffset.y;
          const clamp = (value: number) => Math.max(-MAGNET_MAX_PX, Math.min(MAGNET_MAX_PX, value));
          magnetOffset.x = clamp((event.clientX - cx) * MAGNET_PULL);
          magnetOffset.y = clamp((event.clientY - cy) * MAGNET_PULL);
          magnet.style.translate = `${magnetOffset.x.toFixed(1)}px ${magnetOffset.y.toFixed(1)}px`;
        }
        wake();
      };

      const onOver = (event: PointerEvent) => {
        const target = event.target instanceof Element ? event.target : null;
        const text = !!target?.closest(TEXT);
        root.classList.toggle('fx-text', text);
        root.classList.toggle('fx-hover', !text && !!target?.closest(INTERACTIVE));
      };

      const onDown = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') {
          return;
        }
        root.classList.add('fx-down');
        spawn(event.clientX, event.clientY, 12);
        wake();
      };
      const onUp = () => root.classList.remove('fx-down');
      const onLeave = () => {
        root.classList.remove('fx-visible');
        clearTilt(lastTilt);
        clearMagnet(lastMagnet);
        lastTilt = null;
        lastMagnet = null;
      };

      const themeWatch = new MutationObserver(() => {
        colors = readColors();
      });
      themeWatch.observe(root, { attributes: true, attributeFilter: ['class'] });

      resize();
      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerover', onOver, { passive: true });
      document.addEventListener('pointerdown', onDown, { passive: true });
      document.addEventListener('pointerup', onUp, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
      window.addEventListener('blur', onLeave);

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        themeWatch.disconnect();
        window.removeEventListener('resize', resize);
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerover', onOver);
        document.removeEventListener('pointerdown', onDown);
        document.removeEventListener('pointerup', onUp);
        document.documentElement.removeEventListener('mouseleave', onLeave);
        window.removeEventListener('blur', onLeave);
        root.classList.remove('fx-cursor', 'fx-visible', 'fx-hover', 'fx-text', 'fx-down');
        clearTilt(lastTilt);
        clearMagnet(lastMagnet);
        dot.remove();
        ring.remove();
        canvas.remove();
      });
    });
  }
}
