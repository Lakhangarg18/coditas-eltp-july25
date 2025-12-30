import { Component } from '@angular/core';

@Component({
  selector: 'app-friend',
  imports: [],
  templateUrl: './friend.html',
  styleUrl: './friend.css'
})
export class Friend {
  name = "Nandini Korukonda"
  classForName = "name"

  changeName() {
    this.name = "Ayush Sindal"
  }
}
