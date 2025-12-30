import { useState } from "react";
import ServerList from "../ServerList/ServerList.tsx";
import styles from "./Main.module.scss" 
import type { MainProps } from "./Main.types.ts" 
import { servers } from "../../data.ts";
 
const Main = ({}: MainProps) => { 
    const [serverList, setServerList] = useState(servers);

    const handleToggle = (id: number) => {
        const serverIndex = serverList.findIndex(s => s.id === id);
        if(serverIndex === -1) return;

        const isOn = serverList[serverIndex].status === "ON";
        serverList[serverIndex].status = isOn ? "OFF" : "ON";

        setServerList([...serverList]);
    }

    return (
        <main className={styles.Main}>
            <ServerList serverList={serverList} onToggle={handleToggle}/>
        </main>
    )
}; 
 
export default Main 
