import styles from "./Pokemon.module.scss"
import type { PokemonProps } from "./Pokemon.types.ts"

const Pokemon = ({ name }: PokemonProps) => {
    return (
        <div className={styles.Pokemon}>
            <span>{name}</span>
        </div>
    )
};

export default Pokemon;
