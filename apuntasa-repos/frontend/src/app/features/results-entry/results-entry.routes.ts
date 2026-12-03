import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/layout/unsaved-changes.guard';
import { RESULTS_ENTRY_PROVIDERS } from './infrastructure/providers';

export const RESULTS_ENTRY_ROUTES: Routes = [
  {
    path: '',
    title: 'Ingreso de Resultados',
    providers: RESULTS_ENTRY_PROVIDERS,
    canDeactivate: [unsavedChangesGuard],
    loadComponent: () =>
      import('./ui/pages/results-entry/results-entry.component').then(
        (m) => m.ResultsEntryComponent,
      ),
  },
];
