import { Routes } from '@angular/router';

export const RESULTS_ENTRY_ROUTES: Routes = [
  {
    path: '',
    title: 'Ingreso de Resultados',
    loadComponent: () =>
      import('./ui/pages/results-entry/results-entry.component').then(
        (m) => m.ResultsEntryPageComponent,
      ),
  },
];
