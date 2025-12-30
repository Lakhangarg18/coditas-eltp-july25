import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  value = 0;

  increment() {
    this.value++;
  }

  decrement() {
    this.value--;
  }
}
