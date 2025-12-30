import type { Pokemon } from "../Pokemon/Pokemon.types";

export interface PokeListProps {
    title: string;
    pokemonList: Pokemon[];
    toggleIsCaught: (id: number) => void;
} 
