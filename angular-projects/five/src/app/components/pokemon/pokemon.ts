import { Component, EventEmitter, input, Output } from '@angular/core';
import { IPokemon } from './pokemon.types';

@Component({
  selector: 'app-pokemon',
  imports: [],
  templateUrl: './pokemon.html',
  styleUrl: './pokemon.scss'
})
export class Pokemon {
  pokemon = input.required<IPokemon>();
  @Output() pokeClick = new EventEmitter();

  arrowClicked() {
    this.pokeClick.emit(this.pokemon());
  }
}
