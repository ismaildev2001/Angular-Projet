import { Routes } from '@angular/router';
import { About } from './about/about';
import { Catalogue } from './catalogue/catalogue';
import { Courses } from './courses/courses';
import { Home } from './home/home';
import { Task } from './task/task';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'task', component: Task },
  { path: 'about', component: About },
  { path: 'courses', component: Courses },
  { path: 'catalogue', component: Catalogue },
];
