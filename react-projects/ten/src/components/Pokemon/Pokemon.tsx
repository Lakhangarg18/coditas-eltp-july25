import styles from "./Pokemon.module.scss"
import type { PokemonProps } from "./Pokemon.types.ts"

const Pokemon = ({ name, isCaught, toggleIsCaught }: PokemonProps) => {
    return (
        <div className={styles.Pokemon}>
            {isCaught && <span
                className={styles.arrow}
                onClick={toggleIsCaught}
            >&larr;</span>}

            <span>{name}</span>

            {!isCaught && <span
                className={styles.arrow}
                onClick={toggleIsCaught}
            >&rarr;</span>}
        </div>
    )
};

export default Pokemon 
