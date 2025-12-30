import { Component, input } from '@angular/core';
import { Button } from "../button/button";
import { Interns } from '../../app.types';

@Component({
  selector: 'app-main',
  imports: [Button],
  templateUrl: './main.html',
  styleUrl: './main.scss'
})
export class Main {
  interns = input.required<Interns>();
}
