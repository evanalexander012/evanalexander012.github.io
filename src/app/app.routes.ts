import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Evan Alexander | Full-Stack Software Engineer' },
  { path: 'about', loadComponent: () => import('./about/about.component').then(m => m.AboutComponent), title: 'About | Evan Alexander' },
  { path: 'projects', loadComponent: () => import('./projects/projects.component').then(m => m.ProjectsComponent), title: 'Projects | Evan Alexander' },
  { path: 'resume', loadComponent: () => import('./resume/resume.component').then(m => m.ResumeComponent), title: 'Resume | Evan Alexander' },
  { path: '**', redirectTo: '' }
];
