import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-friend',
  imports: [],
  templateUrl: './friend.html',
  styleUrl: './friend.css'
})
export class Friend {
  // signal based input
  name = input.required<string>();
  age = input.required<number>();

  // decorator based input
  // @Input({ required: true }) name!: string;
}
