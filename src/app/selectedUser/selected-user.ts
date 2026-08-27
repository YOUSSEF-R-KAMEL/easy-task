import { Injectable, signal } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

@Injectable({
  providedIn: 'root',
})
export class SelectedUser {
    users = DUMMY_USERS
    selectedUser = signal(this.users[0]);
}
