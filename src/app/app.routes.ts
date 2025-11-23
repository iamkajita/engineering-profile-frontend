import { Routes } from '@angular/router';
import { MenuComponent } from './components/menu/menu.component';
import { EngineerListComponent } from './components/engineer-list/engineer-list.component';
import { EngineerRegisterComponent } from './components/engineer-register/engineer-register.component';
import { EngineerDetailComponent } from './components/engineer-detail/engineer-detail.component';

export const routes: Routes = [
  { path: '', component: MenuComponent },
  { path: 'engineers', component: EngineerListComponent },
  { path: 'engineers/register', component: EngineerRegisterComponent },
  { path: 'engineers/:id/edit', component: EngineerRegisterComponent },
  { path: 'engineers/:id/detail', component: EngineerDetailComponent },  // ← これが必要
  { path: '**', redirectTo: '' }
];