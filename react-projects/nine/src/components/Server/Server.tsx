import Pill from "../Pill/Pill.tsx";
import styles from "./Server.module.scss"; 
import type { ServerProps } from "./Server.types.ts";
import { type MouseEvent } from "react";
 
const Server = ({ name, status, onToggle }: ServerProps) => { 
    const backgroundColor = status === "ON" ? "GREEN" : "RED";

    const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onToggle();
    }

    return (
        <div className={styles.Server}>
            <h3>{name}</h3>
            <Pill backgroundColor={backgroundColor} text={status} />
            <button onClick={(e) => handleToggle(e)}>Toggle Status</button>
        </div>
    )
}; 
 
export default Server 
