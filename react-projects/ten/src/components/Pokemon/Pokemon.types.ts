export interface Pokemon {
    id: number;
    name: string;
    isCaught: boolean;
}

export interface PokemonProps extends Pokemon {
    toggleIsCaught: () => void
} 
