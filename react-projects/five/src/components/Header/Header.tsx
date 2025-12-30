import styles from "./Header.module.scss";
import type { HeaderProps } from "./Header.types";

const Header = (props: HeaderProps) => {
    return (
        <header className={styles.Header}>
            <h1>Pokedex</h1>
        </header>
    )
}

export default Header;