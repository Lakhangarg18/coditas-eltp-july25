import Button from "../Button/Button.tsx";
import styles from "./Header.module.scss" 
import type { HeaderProps } from "./Header.types.ts" 
 
const Header = ({onAddIntern}: HeaderProps) => { 
    return (
        <header className={styles.Header}>
            <h1>Intern Management</h1>
            <Button primary onClick={onAddIntern}>Add Intern</Button>
        </header>
    )
}; 
 
export default Header 
