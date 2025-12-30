export type ServerStatus = "ON" | "OFF";

export interface Server {
    id: number;
    name: string;
    status: ServerStatus;
}

export interface ServerProps extends Server {
    onToggle: () => void;
} 
