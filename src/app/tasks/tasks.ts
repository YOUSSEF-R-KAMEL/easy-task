import { Component, computed, inject } from '@angular/core';
import { SelectedUser } from '../selectedUser/selected-user';
import { dummyTasks } from '../dummy-tasks';
import { Sidebar } from "../sidebar/sidebar";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasks',
  imports: [Sidebar, RouterLink],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  selectedUserService = inject(SelectedUser);
  currentUser = this.selectedUserService.selectedUser;
  userTasks = computed(() => {
    return dummyTasks.filter((task) => {
      return task.userId === this.currentUser().id;
    });
  });
  constructor() {
    console.log(this.userTasks());
  }
}
