import { useState } from "react";
import styles from "./Counter.module.scss"
import type { CounterProps } from "./Counter.types.ts"

const Counter = ({ count, incrementCount }: CounterProps) => {
    // const [count, setCount] = useState(0);
    // const incrementCount = () => setCount(count + 1);

    return (
        <div className={styles.Counter}>
            <h3>{count}</h3>
            <button onClick={incrementCount}>Increment</button>
        </div>
    )
};

export default Counter;
