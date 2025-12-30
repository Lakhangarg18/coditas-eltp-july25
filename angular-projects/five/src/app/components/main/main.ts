import { Component } from '@angular/core';
import { PokemonList } from "../pokemon-list/pokemon-list";
import { IPokemon } from '../pokemon/pokemon.types';

@Component({
  selector: 'app-main',
  imports: [PokemonList],
  templateUrl: './main.html',
  styleUrl: './main.scss'
})
export class Main {
  pokemons: IPokemon[] = [
    { id: 1, name: "Charizard", isCaught: true },
    { id: 2, name: "Blastoise", isCaught: false },
    { id: 3, name: "Venusaur", isCaught: true },
    { id: 4, name: "Pikachu", isCaught: false },
    { id: 5, name: "Butterfree", isCaught: true },
    { id: 6, name: "Machamp", isCaught: false },
  ]

  get all() {
    return this.pokemons.filter(p => !p.isCaught)
  }

  get caught() {
    return this.pokemons.filter(p => p.isCaught)
  }

  onPokeClick(pokemon: IPokemon) {
    pokemon.isCaught = !pokemon.isCaught;
    console.log(pokemon);
  } 
}
