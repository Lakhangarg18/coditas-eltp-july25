import MenuItem from "../MenuItem/MenuItem";
import styles from "./Menu.module.scss";
import type { MenuProps } from "./Menu.types";

const Menu = ({ items, onMenuClick }: MenuProps) => {
    return (
        <div className={styles.Menu}>
            {
                items.map(item => <MenuItem 
                    key={item.id}
                    {...item} 
                    onMenuClick={() => onMenuClick(item.id)}
                />)
            }
        </div>
    )
}

export default Menu;