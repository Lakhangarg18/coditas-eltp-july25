import styles from "./Header.module.scss" 
import type { HeaderProps } from "./Header.types.ts" 
 
const Header = ({}: HeaderProps) => { 
    return (
        <header className={styles.Header}>
            <h1>Servers</h1>
        </header>
    ) 
}; 
 
export default Header 
