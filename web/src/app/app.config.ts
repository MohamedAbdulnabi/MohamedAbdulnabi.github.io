import { ViewportScroller } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners, provideEnvironmentInitializer } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  ActivatedRouteSnapshot,
  Event,
  NavigationEnd,
  NavigationSkipped,
  Router,
  Scroll,
  ViewTransitionInfo,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

function deepest(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  return route.firstChild ? deepest(route.firstChild) : route;
}

/** Links to a section of the page already on screen only scroll, so they skip the page transition. */
export function skipSamePageTransition({ transition, from, to }: ViewTransitionInfo): void {
  const before = deepest(from);
  const after = deepest(to);
  if (before.routeConfig === after.routeConfig && before.url.join('/') === after.url.join('/')) {
    transition.skipTransition();
  }
}

const INSTANT: ScrollOptions = { behavior: 'instant' };

/**
 * A link to another page lands at the top of the new page, or at the section it names, at once. The page
 * transition already shows the change, and a smooth scroll from where the last page was left would look like
 * the new page rewinding. Links to a section of the page on screen keep the smooth scroll, and Back and Forward
 * are left to Angular, which already restores those positions at once. Angular's own scroll comes right after
 * this one, to the same place, so it has nothing left to do.
 */
export function scrollNewPagesInstantly(scroller: Pick<ViewportScroller, 'scrollToAnchor' | 'scrollToPosition'>): (event: Event) => void {
  const newPages = new WeakSet<NavigationEnd | NavigationSkipped>();
  let shown: string | undefined;
  return (event) => {
    if (event instanceof NavigationEnd) {
      const page = event.urlAfterRedirects.split('#')[0];
      if (page !== shown) {
        newPages.add(event);
      }
      shown = page;
    } else if (event instanceof Scroll && !event.position && newPages.has(event.routerEvent)) {
      if (event.anchor) {
        scroller.scrollToAnchor(event.anchor, INSTANT);
      } else {
        scroller.scrollToPosition([0, 0], INSTANT);
      }
    }
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({ skipInitialTransition: true, onViewTransitionCreated: skipSamePageTransition }),
    ),
    provideEnvironmentInitializer(() => {
      inject(Router).events.subscribe(scrollNewPagesInstantly(inject(ViewportScroller)));
    }),
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay()),
  ],
};
