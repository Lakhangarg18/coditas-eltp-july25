import { useEffect, useState } from "react";
import Menu from "../Menu/Menu";
import styles from "./Main.module.scss";
import type { User } from "../UserDetails/UserDetails.types";
import userService from "../../services/user.service";
import UserDetails from "../UserDetails/UserDetails";

const Main = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [user, setUser] = useState<User>();

    const handleMenuClick = (id: number) => {
        const user = users.find(u => u.id === id);
        setUser(user);
    }

    const getUsers = async () => {
        try {
            const users = await userService.getUsers();
            setUsers(users);
        } catch(e) {
            console.log('something went wrong');
        }
    }

    useEffect(() => {
        getUsers()
    }, []);

    return (
        <main className={styles.Main}>
            <Menu 
                items={users.map(u => ({ id: u.id, text: u.name }))} 
                onMenuClick={handleMenuClick}
            />
            <UserDetails user={user} />
        </main>
    )
}

export default Main;