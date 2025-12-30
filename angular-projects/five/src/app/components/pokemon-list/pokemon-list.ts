import { Component, EventEmitter, input, Output } from '@angular/core';
import { Pokemon } from "../pokemon/pokemon";
import { IPokemon } from '../pokemon/pokemon.types';

@Component({
  selector: 'app-pokemon-list',
  imports: [Pokemon],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss'
})
export class PokemonList {
  title = input.required<string>();
  pokeList = input.required<IPokemon[]>();
  @Output() pokeClick = new EventEmitter();

  onPokeClick(pokemon: IPokemon) {
    this.pokeClick.emit(pokemon);
  }

}
