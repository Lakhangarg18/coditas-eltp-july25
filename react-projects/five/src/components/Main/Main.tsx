import { pokemons } from "../../data.ts";
import PokemonList from "../PokemonList/PokemonList.tsx";
import styles from "./Main.module.scss" 
import type { MainProps } from "./Main.types.ts" 
 
const Main = ({}: MainProps) => { 

    return (
        <main className={styles.Main}>
            <PokemonList 
                title="All" 
                pokemonList={pokemons}
            />

            <PokemonList 
                title="Caught" 
                pokemonList={pokemons.filter(p => p.isCaught)}
            />
        </main>
    ); 
}; 
 
export default Main 
