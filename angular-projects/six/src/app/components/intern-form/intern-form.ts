import { Component, input, output } from '@angular/core';
import { Intern } from '../../app.types';
import { Button } from "../button/button";

@Component({
  selector: 'app-intern-form',
  imports: [Button],
  templateUrl: './intern-form.html',
  styleUrl: './intern-form.scss'
})
export class InternForm {
  title = input.required<string>();
  intern = input<Intern>();
  save = output<Intern>();

  onSave(e: Event) {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    const intern: Intern = {
      id: this.intern()?.id || `${Math.random() * 9999}${Date.now()}`,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      age: formData.get("age") as string,
      password: formData.get("password") as string
    }

    this.save.emit(intern);

  }
}
