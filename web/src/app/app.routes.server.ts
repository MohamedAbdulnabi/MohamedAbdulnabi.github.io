import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './content/profile';

/** Every page is rendered to static HTML at build time, so the site can be hosted on any static host. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map((project) => ({ slug: project.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
