import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { TasksService } from '../../shared/services/tasks/tasksService';
import { UsersService } from '../../shared/services/users/usersService';

import { Task } from '../../shared/models/ITask';
import { User } from '../../shared/models/IUser';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  private route = inject(ActivatedRoute);
  private tasksService = inject(TasksService);
  private usersService = inject(UsersService);

  task: Task | undefined;
  user: User | undefined;

  constructor() {
    const taskId = this.route.snapshot.paramMap.get('id');

    if (taskId) {
      this.loadTask(taskId);
    }
  }

  private loadTask(id: string) {
    this.tasksService.getTaskById(id).subscribe({
      next: (task) => {
        this.task = task;

        this.loadUser(task.userId);
      },

      error: (error) => {
        console.error('Error loading task:', error);

        this.task = undefined;
      },
    });
  }

  private loadUser(userId: string) {
    this.usersService.getUserById(userId).subscribe({
      next: (user) => {
        this.user = user;
      },

      error: (error) => {
        console.error('Error loading user:', error);
      },
    });
  }

  markAsCompleted() {
    if (!this.task) {
      return;
    }

    this.tasksService
      .updateTask(this.task.id, {
        status: 'completed',
      })
      .subscribe({
        next: (updatedTask) => {
          this.task = updatedTask;
        },

        error: (error) => {
          console.error('Error updating task:', error);
        },
      });
  }
}
