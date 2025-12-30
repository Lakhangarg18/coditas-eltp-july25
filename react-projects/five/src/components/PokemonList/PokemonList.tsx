import Pokemon from "../Pokemon/Pokemon.tsx";
import styles from "./PokemonList.module.scss"
import type { PokemonListProps } from "./PokemonList.types.ts"

const PokemonList = ({ title, pokemonList }: PokemonListProps) => {
    return (
        <div className={styles.PokemonList}>
            <h2>{title}</h2>
            {
                pokemonList.map(pokemon => {
                    return <Pokemon  
                        // id={pokemon.id}
                        // name={pokemon.name}
                        // isCaught={pokemon.isCaught}
                        {...pokemon}
                    />
                })
            }
        </div>
    )
};

export default PokemonList 
