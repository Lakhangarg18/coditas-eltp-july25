export interface FriendProps {
    name: string;
    age: number;
    isHungry: boolean;
    husband: undefined;
    peace: null;
    friends: string[];
    address: { city: string };
    eat: () => string;
}