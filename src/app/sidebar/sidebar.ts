import { Component } from '@angular/core';
import { Users } from '../users/users';

@Component({
  selector: 'app-sidebar',
  imports: [Users],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {}
