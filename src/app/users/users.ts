  import { Component, computed, inject, signal } from '@angular/core';
  import { SelectedUser } from '../selectedUser/selected-user';
  import { DUMMY_USERS } from '../dummy-users';

  @Component({
    selector: 'app-users',
    imports: [],
    templateUrl: './users.html',
    styleUrl: './users.css',
  })
  export class Users {
    selectedUserService = inject(SelectedUser);
    currentUser = this.selectedUserService.selectedUser;
    users = DUMMY_USERS;

    imagePath = computed(
      () => 'images/users/' + this.selectedUserService.selectedUser().avatar
    );

    onSelectedUser(user: any) {
      this.selectedUserService.selectedUser.set(user);
    }
  }
