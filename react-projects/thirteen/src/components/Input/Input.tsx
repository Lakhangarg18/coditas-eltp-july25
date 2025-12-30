import styles from "./Input.module.scss" 
import type { InputProps } from "./Input.types.ts" 
 
const Input = (props: InputProps) => { 
    return (
        <div className={styles.Input}>
            <input {...props} />
        </div>
    ); 
}; 
 
export default Input;
