import { Routes } from '@angular/router';
import { FormPageComponent } from './pages/form-page.component';
import { ResultsPageComponent } from './pages/results-page.component';

export const routes: Routes = [
  { path: '', component: FormPageComponent },
  { path: 'results', component: ResultsPageComponent },
  { path: '**', redirectTo: '' }
];
