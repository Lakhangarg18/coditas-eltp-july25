import { Component, signal } from '@angular/core';
import { Header } from "./components/header/header";
import { Main } from "./components/main/main";
import { Modal } from "./components/modal/modal";
import { InternForm } from "./components/intern-form/intern-form";
import { Intern, Interns } from './app.types';

@Component({
  selector: 'app-root',
  imports: [Header, Main, Modal, InternForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  interns = signal<Interns>([]);
  showRegisterModal = signal<boolean>(false);

  displayRegisterModal() {
    this.showRegisterModal.update(_ => true);
  }

  addIntern(intern: Intern) {
    this.interns.update(internList => [...internList, intern]);
    this.showRegisterModal.update(_ => false);
  }
}
