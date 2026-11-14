import { Routes } from '@angular/router';
import { About } from './about/about';
import { Task } from './task/task';

export const routes: Routes = [
  { path: 'task', component: Task },
  { path: 'about', component: About },
];
