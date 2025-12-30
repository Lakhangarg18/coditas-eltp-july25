import { useState } from "react";
import styles from "./Main.module.scss" 
import type { MainProps } from "./Main.types.ts" 
import { pokeList } from "../../data.ts";
import PokeList from "../PokeList/PokeList.tsx";
 
const Main = ({}: MainProps) => { 
    const [pokemons, setPokemons] = useState(pokeList);

    const toggleIsCaught = (id: number) => {
        const pokemonIndex = pokemons.findIndex(p => p.id === id);
        if(pokemonIndex === -1) return;

        pokemons[pokemonIndex].isCaught = !pokemons[pokemonIndex].isCaught;

        setPokemons([...pokemons]);
    }

    return (
        <main className={styles.Main}>
            <PokeList
                title="Not Caught"
                pokemonList={pokemons.filter(p => !p.isCaught)}
                toggleIsCaught={toggleIsCaught}
            />
            
            <PokeList
                title="Caught"
                pokemonList={pokemons.filter(p => p.isCaught)}
                toggleIsCaught={toggleIsCaught} 
            />
        </main>
    )
}; 
 
export default Main 
