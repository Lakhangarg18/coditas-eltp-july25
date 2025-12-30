import styles from "./Pill.module.scss"
import type { PillProps } from "./Pill.types.ts"

const Pill = ({ text, backgroundColor }: PillProps) => {
    return (
        <span style={{ backgroundColor }} className={styles.Pill}>
            <span>{text}</span>
        </span>
    )
};

export default Pill 
