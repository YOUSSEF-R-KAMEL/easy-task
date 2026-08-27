import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { dummyTasks } from '../dummy-tasks';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  private route = inject(ActivatedRoute);

  task = dummyTasks.find((task) => task.id === this.route.snapshot.paramMap.get('id'));
}
