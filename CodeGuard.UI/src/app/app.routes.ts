import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login';
import { DashboardComponent } from './features/dashboard/dashboard';
import { ProjectListComponent } from './features/projects/project-list/project-list';
import { ProjectFormComponent } from './features/projects/project-form/project-form';
import { ProjectDetailComponent } from './features/projects/project-detail/project-detail';
import { BugListComponent } from './features/bugs/bug-list/bug-list';
import { BugDetailsComponent } from './features/bugs/bug-details/bug-details';
import { BugFormComponent } from './features/bugs/bug-form/bug-form';
import { UserListComponent } from './features/admin/user-list/user-list';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'projects', component: ProjectListComponent, canActivate: [authGuard] },
  { path: 'projects/create', component: ProjectFormComponent, canActivate: [authGuard] },
  { path: 'projects/edit/:id', component: ProjectFormComponent, canActivate: [authGuard] },
  { path: 'projects/:id', component: ProjectDetailComponent, canActivate: [authGuard] },
  { path: 'bugs', component: BugListComponent, canActivate: [authGuard] },
  { path: 'bugs/create', component: BugFormComponent, canActivate: [authGuard] },
  { path: 'bugs/edit/:id', component: BugFormComponent, canActivate: [authGuard] },
  { path: 'bugs/:id', component: BugDetailsComponent, canActivate: [authGuard] },
  { path: 'users', component: UserListComponent, canActivate: [authGuard] },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];
