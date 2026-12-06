import {
  ActivatedRouteSnapshot,
  NavigationEnd,
  NavigationSkipped,
  NavigationSkippedCode,
  Route,
  Scroll,
  UrlSegment,
  ViewTransitionInfo,
} from '@angular/router';
import { scrollNewPagesInstantly, skipSamePageTransition } from './app.config';

describe('page transitions', () => {
  const home: Route = { path: '' };
  const project: Route = { path: 'projects/:slug' };

  function snapshot(routeConfig: Route, ...paths: string[]): ActivatedRouteSnapshot {
    const leaf = { routeConfig, url: paths.map((p) => new UrlSegment(p, {})), firstChild: null };
    return { firstChild: leaf } as unknown as ActivatedRouteSnapshot;
  }

  function run(from: ActivatedRouteSnapshot, to: ActivatedRouteSnapshot): boolean {
    const skipTransition = vi.fn();
    skipSamePageTransition({ transition: { skipTransition }, from, to } as unknown as ViewTransitionInfo);
    return skipTransition.mock.calls.length > 0;
  }

  it('skip the fade when a link only scrolls to a section of the same page', () => {
    expect(run(snapshot(home), snapshot(home))).toBe(true);
  });

  it('play the fade when the visitor moves to another page', () => {
    expect(run(snapshot(home), snapshot(project, 'projects', 'universal-report-engine'))).toBe(false);
    expect(run(snapshot(project, 'projects', 'a'), snapshot(project, 'projects', 'b'))).toBe(false);
  });
});

describe('scrolling after a link', () => {
  let id = 0;
  const instant = { behavior: 'instant' };

  function setup(firstUrl: string) {
    const scroller = { scrollToAnchor: vi.fn(), scrollToPosition: vi.fn() };
    const handle = scrollNewPagesInstantly(scroller);
    handle(arrive(firstUrl));
    return { scroller, handle };
  }

  function arrive(url: string): NavigationEnd {
    return new NavigationEnd(++id, url, url);
  }

  function scrollAfter(navigation: NavigationEnd | NavigationSkipped, anchor: string | null, restored: [number, number] | null = null) {
    return new Scroll(navigation, restored, anchor);
  }

  it('a link to another page opens it at the top at once', () => {
    const { scroller, handle } = setup('/');
    const privacy = arrive('/privacy');
    handle(privacy);
    handle(scrollAfter(privacy, null));

    expect(scroller.scrollToPosition).toHaveBeenCalledExactlyOnceWith([0, 0], instant);
    expect(scroller.scrollToAnchor).not.toHaveBeenCalled();
  });

  it('a link to a section of another page lands on that section at once', () => {
    const { scroller, handle } = setup('/privacy');
    const skills = arrive('/#skills');
    handle(skills);
    handle(scrollAfter(skills, 'skills'));

    expect(scroller.scrollToAnchor).toHaveBeenCalledExactlyOnceWith('skills', instant);
    expect(scroller.scrollToPosition).not.toHaveBeenCalled();
  });

  it('leaves links within the page on screen, and Back or Forward, to the smooth or restored scroll', () => {
    const { scroller, handle } = setup('/#about');
    const skills = arrive('/#skills');
    handle(skills);
    handle(scrollAfter(skills, 'skills'));
    handle(scrollAfter(new NavigationSkipped(++id, '/#skills', '', NavigationSkippedCode.IgnoredSameUrlNavigation), 'skills'));
    const back = arrive('/privacy');
    handle(back);
    handle(scrollAfter(back, null, [0, 1200]));

    expect(scroller.scrollToAnchor).not.toHaveBeenCalled();
    expect(scroller.scrollToPosition).not.toHaveBeenCalled();
  });
});
