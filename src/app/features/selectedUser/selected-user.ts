import { Injectable, signal } from '@angular/core';
import { User } from '../../shared/models/IUser';

@Injectable({
  providedIn: 'root',
})
export class SelectedUser {
  selectedUser = signal<User>({
    id: 'u1',
    name: 'Jasmine Washington',
    avatar: 'user-1.jpg',
  });

  selectUser(user: User) {
    this.selectedUser.set(user);
  }
}