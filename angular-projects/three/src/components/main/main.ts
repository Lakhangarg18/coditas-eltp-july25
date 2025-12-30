import { Component } from '@angular/core';
import { Friend } from '../friend/friend';
import { Counter } from "../counter/counter";
import { Server } from "../server/server";

@Component({
  selector: 'app-main',
  imports: [Friend, Counter, Server],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {

}
