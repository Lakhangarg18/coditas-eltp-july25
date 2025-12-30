import { applyClass } from "../../utilities/apply-class";
import styles from "./Friend.module.scss";
import type { FriendProps } from "./friend.types";

const Friend = ({ name, number, isClose }: FriendProps) => {
    const classes = applyClass({
        [styles.Friend]: true,
        [styles.Close]: isClose
    });

    return (
        <div className={classes}>
            <h2>{name}</h2>
            <span>{number}</span>
        </div>
    )
}

export default Friend;