import { Component } from '@angular/core';
import { Friend } from "../friend/friend";
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-main',
  imports: [Friend, NgFor, NgIf],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {
  friends = [
    { id:1, name: 'Lataji', age: 22 },
    { id:2, name: 'Nandini', age: 23 },
    { id:3, name: 'Ayush', age: 24 },
  ];
}
