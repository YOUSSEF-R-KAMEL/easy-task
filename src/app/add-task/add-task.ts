import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DUMMY_USERS } from '../dummy-users';

@Component({
  selector: 'app-add-task',
  imports: [RouterLink],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  users = DUMMY_USERS

}
