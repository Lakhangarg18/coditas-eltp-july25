import type { MenuItem } from "../MenuItem/MenuItem.types";

export interface MenuProps {
    items: MenuItem[];
    onMenuClick: (id: number) => void;
}