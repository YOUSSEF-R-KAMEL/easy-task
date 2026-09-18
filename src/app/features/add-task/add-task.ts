import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { UsersService } from '../../shared/services/users/usersService';
import { TasksService } from '../../shared/services/tasks/tasksService';

import { Task } from '../../shared/models/ITask';
import { User } from '../../shared/models/IUser';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  private usersService = inject(UsersService);
  private tasksService = inject(TasksService);
  private router = inject(Router);

  users: User[] = [];

  taskForm = new FormGroup({
    title: new FormControl('', {
      validators: [Validators.required],
    }),

    summary: new FormControl('', {
      validators: [Validators.required],
    }),

    dueDate: new FormControl('', {
      validators: [Validators.required],
    }),

    userId: new FormControl('', {
      validators: [Validators.required],
    }),
  });

  constructor() {
    this.loadUsers();
  }

  private loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
      },

      error: (error) => {
        console.error('Error loading users:', error);
      },
    });
  }

  onAddTask() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const formValue = this.taskForm.getRawValue();

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: formValue.title!,
      summary: formValue.summary!,
      dueDate: formValue.dueDate!,
      userId: formValue.userId!,
      status: 'pending',
    };

    this.tasksService.addTask(newTask).subscribe({
      next: (task) => {
        console.log('Task created:', task);

        this.taskForm.reset();

        this.router.navigateByUrl('/tasks');
      },

      error: (error) => {
        console.error('Error creating task:', error);
      },
    });
  }
}
