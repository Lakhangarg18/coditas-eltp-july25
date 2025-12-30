export interface Friend {
    id: number;
    name: string;
    number: string;
    isClose: boolean;
}

export interface FriendProps extends Friend {}