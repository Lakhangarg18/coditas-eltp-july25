import styles from "./MenuItem.module.scss";
import type { MenuItemProps } from "./MenuItem.types";

const MenuItem = ({text, onMenuClick}:MenuItemProps) => {
    return (
        <div onClick={onMenuClick} className={styles.MenuItem}>
            <span>{text}</span>
        </div>
    )
}

export default MenuItem;