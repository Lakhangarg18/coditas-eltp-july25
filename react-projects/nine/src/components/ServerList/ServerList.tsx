import Server from "../Server/Server.tsx";
import styles from "./ServerList.module.scss"
import type { ServerListProps } from "./ServerList.types.ts"

const ServerList = ({ serverList, onToggle }: ServerListProps) => {
    return (
        <>
            {
                serverList.map(server => <Server 
                    {...server} 
                    onToggle={() => onToggle(server.id)}
                />)
            }
        </>
    )
};

export default ServerList 
