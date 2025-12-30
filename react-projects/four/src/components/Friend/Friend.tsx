import styles from "./Friend.module.scss";
import type { FriendProps } from "./Friend.types";

const Friend = (props: FriendProps) => {
    console.log(props.address);

    return (
        <div className={styles.Friend}>
            <span>{props.name}</span>,
            <span>{props.age}</span>,
            <span>{props.isHungry}</span>,
            <span>{props.husband}</span>,
            <span>{props.peace}</span>,
            <span>{props.friends[0]}</span>
            {/* <span>{props.address}</span> */}
            <span>{props.address?.city}</span>
            <span>{props.eat()}</span>
        </div>
    )
}

export default Friend;