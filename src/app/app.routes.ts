// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AssetsListComponent } from './features/assets-list/assets-list';
import { AssetDetailComponent } from './features/asset-detail/asset-detail';

export const routes: Routes = [
  // 1. Default route: instantly redirects users to the main directory
  { path: '', redirectTo: 'assets', pathMatch: 'full' },
  
  // 2. The main list view featuring your real-time search grid
  { path: 'assets', component: AssetsListComponent },
  
  // 3. The detail view (the ':id' grabs the specific number from the URL)
  { path: 'assets/:id', component: AssetDetailComponent },
  
  // 4. Wildcard fallback: catches typos in the URL and sends them back to the start
  { path: '**', redirectTo: 'assets' }
];