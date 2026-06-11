import { Routes } from '@angular/router';
import { Kanto } from './components/kanto/kanto';
import { Johto } from './components/johto/johto';
import { Home } from './home/home'; 

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  
  // 2. Main content routes
  { path: 'home', component: Home },
  { path: 'kanto', component: Kanto },
  { path: 'johto', component: Johto },
  
  // 3. Fallback route for unknown URLs
  { path: '**', redirectTo: 'home' }
];