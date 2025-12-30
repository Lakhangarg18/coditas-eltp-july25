import Friend from "../Friend/Friend";
import { friendList } from "../Friend/friend.data";
import styles from "./Main.module.scss";
import type { MainProps } from "./Main.types";


const Main = (props: MainProps) => {
    return (
        <main className={styles.Main}>
            {
                friendList.map(friend => <Friend {...friend} />)
            }
        </main>
    );
}

export default Main;