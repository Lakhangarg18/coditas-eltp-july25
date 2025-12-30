export interface MenuItem {
    id: number;
    text: string;
}

export interface MenuItemProps extends MenuItem {
    onMenuClick: () => void;
}