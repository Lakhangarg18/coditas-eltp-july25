import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-server',
  imports: [NgClass],
  templateUrl: './server.html',
  styleUrl: './server.css'
})
export class Server {
  name = "EC2 t2 micro"
  isOn = true;

  toggleStatus() {
    this.isOn = !this.isOn;
  }
}
