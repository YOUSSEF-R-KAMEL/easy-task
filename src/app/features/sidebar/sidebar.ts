import { Component } from '@angular/core';

import { Users } from '../users/users';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [Users],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {}