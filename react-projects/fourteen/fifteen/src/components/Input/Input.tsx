import { forwardRef } from "react";
import styles from "./Input.module.scss";
import type { InputProps } from "./Input.types";


const Input = (props: InputProps) => {
    return <input className={styles.Input} {...props} />
}

// needs to be used in react version < 19
const Input18 = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
    return <input className={styles.Input} {...props} ref={ref} />
})

export default Input;