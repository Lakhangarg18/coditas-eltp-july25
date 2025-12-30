import type { Server } from "../Server/Server.types";

export interface ServerListProps {
    serverList: Server[];
    onToggle: (id: number) => void;
} 
