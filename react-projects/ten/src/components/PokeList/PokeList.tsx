import Pokemon from "../Pokemon/Pokemon.tsx";
import styles from "./PokeList.module.scss" 
import type { PokeListProps } from "./PokeList.types.ts" 
 
const PokeList = ({ title, pokemonList, toggleIsCaught}: PokeListProps) => { 
    return (
        <div className={styles.PokeList}>
            <h2>{title}</h2>
            {
                pokemonList.map(p => <Pokemon 
                        {...p} 
                        toggleIsCaught={() => toggleIsCaught(p.id)}  
                    />)
            }
        </div>
    ) 
}; 
 
export default PokeList 
