import { Component, effect, inject, signal } from '@angular/core';

import { RouterLink } from '@angular/router';

import { SelectedUser } from '../selectedUser/selected-user';
import { Sidebar } from '../sidebar/sidebar';

import { TasksService } from '../../shared/services/tasks/tasksService';
import { Task } from '../../shared/models/ITask';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [Sidebar, RouterLink],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  private selectedUserService = inject(SelectedUser);
  private tasksService = inject(TasksService);

  currentUser = this.selectedUserService.selectedUser;

  allTasks = signal<Task[]>([]);
  userTasks = signal<Task[]>([]);

  constructor() {
    this.loadTasks();

    effect(() => {
      const userId = this.currentUser().id;

      const filteredTasks = this.allTasks().filter((task) => task.userId === userId);

      this.userTasks.set(filteredTasks);
    });
  }

  private loadTasks() {
    this.tasksService.getTasks().subscribe({
      next: (tasks) => {
        this.allTasks.set(tasks);
      },

      error: (error) => {
        console.error('Error loading tasks:', error);
      },
    });
  }

  deleteTask(id: string) {
    this.tasksService.deleteTask(id).subscribe({
      next: () => {
        this.allTasks.update((tasks) => tasks.filter((task) => task.id !== id));
      },

      error: (error) => {
        console.error('Error deleting task:', error);
      },
    });
  }
}
