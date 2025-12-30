import styles from "./Button.module.scss" 
import type { ButtonProps } from "./Button.types.ts" 
 
const Button = ({ children, primary, secondary }: ButtonProps) => { 
    const classList = [];
    if(primary) classList.push(styles.Primary);
    if(secondary) classList.push(styles.Secondary);

    return (
        <button className={classList.join(" ")}>{children}</button>
    ); 
}; 
 
export default Button 
