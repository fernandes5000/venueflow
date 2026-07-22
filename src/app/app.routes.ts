import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/discover/discover.page').then((module) => module.DiscoverPage),
  },
  {
    path: 'experience/:id',
    loadComponent: () =>
      import('./pages/experience-detail/experience-detail.page').then(
        (module) => module.ExperienceDetailPage,
      ),
  },
  { path: '**', redirectTo: '' },
];
