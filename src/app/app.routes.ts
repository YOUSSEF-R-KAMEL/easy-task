import { Routes } from '@angular/router';
import { AddTask } from './add-task/add-task';
import { Tasks } from './tasks/tasks';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  {
    path: 'tasks',
    component: Tasks,
  },
  {
    path: 'tasks/add-task',
    component: AddTask,
  },
];
