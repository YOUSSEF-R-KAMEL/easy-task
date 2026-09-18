import { Routes } from '@angular/router';
import { AddTask } from './features/add-task/add-task';
import { Tasks } from './features/tasks/tasks';
import { TaskDetails } from './features/task-details/task-details';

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
  {
    path: 'tasks/:id',
    component: TaskDetails,
  },
];
