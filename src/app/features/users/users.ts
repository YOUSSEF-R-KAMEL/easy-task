import { Component, inject } from '@angular/core';

import { SelectedUser } from '../selectedUser/selected-user';
import { UsersService } from '../../shared/services/users/usersService';
import { User } from '../../shared/models/IUser';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  private usersService = inject(UsersService);
  private selectedUserService = inject(SelectedUser);

  users: User[] = [];

  currentUser = this.selectedUserService.selectedUser;

  constructor() {
    this.loadUsers();
  }

  private loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
      },

      error: (error) => {
        console.error('GET USERS ERROR:', error);
      },
    });
  }

  onSelectedUser(user: User) {
    this.selectedUserService.selectUser(user);
  }
}