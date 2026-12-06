import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { projectBySlug } from './content/profile';

const SITE = 'Mohamed Abdulnabi';

export const routes: Routes = [
  {
    path: '',
    title: `${SITE} | Software Engineer, Full Stack Developer`,
    loadComponent: () => import('./pages/home').then((m) => m.HomeComponent),
  },
  {
    path: 'projects/:slug',
    title: (route: ActivatedRouteSnapshot) =>
      `${projectBySlug(route.paramMap.get('slug'))?.title.en ?? 'Project not found'} | ${SITE}`,
    loadComponent: () => import('./pages/project-detail').then((m) => m.ProjectDetailComponent),
  },
  {
    path: 'privacy',
    title: `Privacy Policy | ${SITE}`,
    loadComponent: () => import('./pages/privacy').then((m) => m.PrivacyComponent),
  },
  { path: '**', redirectTo: '' },
];
