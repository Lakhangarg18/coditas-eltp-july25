import styles from "./Button.module.scss" 
import type { ButtonProps } from "./Button.types.ts" 
 
const Button = (props: ButtonProps) => { 
    const classList = []; 
    if(props.primary) classList.push(styles.Primary);
    if(props.secondary) classList.push(styles.Secondary);
    return (
        <button className={classList.join(" ")} {...props}>{props.children}</button>
    )
}; 
 
export default Button 
