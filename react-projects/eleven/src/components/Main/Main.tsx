import { useEffect, useState } from "react";
import userService from "../../services/user.service.ts";
import MenuList from "../MenuList/MenuList.tsx";
import UserDetails from "../UserDetails/UserDetails.tsx";
import styles from "./Main.module.scss" 
import type { MainProps } from "./Main.types.ts" 
import type { User } from "../UserDetails/UserDetails.types.ts";

const Main = ({}: MainProps) => {   
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUser, setSelectedUser] = useState<User | undefined>();
    
    const getUsers = async () => {
        try {
           const users = await userService.getUsers();
           setUsers(users);
        } catch (e) {
            console.log(e);
        }
    }

    // [] => dependency array => decides whether to call the callback
    // callback is called on EACH render/rerender when no [] is passed
    // [user] => callback is ONLY called if user has changed in this render from prev render
    // call this callback, everytime user changes
    // [] => only on mount
    // render = mount (1st render)
    // re-render = update (ALL)

    useEffect(() => {
        console.log('Only On First Render!!');
        getUsers();
        // setUsers([]) BAAAAAADDDDDDDDDDDDDD
    }, []);

    useEffect(() => {
        console.log('ON ALL RENDERS and ReRenders!')
        // fn is called when component is DESTROYED
        return () => {
            console.log('just before destruction!! 1');
        }
    });

    useEffect(() => {
        console.log('ONLY WHEN USERS CHANGES')
        // fn is called when component is DESTROYED
        return () => {
            console.log('just before destruction!! 2');
        }
    }, [users]);

    useEffect(() => {
        console.log('ONLY WHEN SELECTED USER CHANGES');
    }, [selectedUser])
    
    return (
        <main className={styles.Main}>
            {
                users.map(u => <p>{u.name}</p>)
            }

            <button onClick={() => setSelectedUser(users[0]!)}></button>

            <MenuList />
            <UserDetails user={selectedUser}/>
        </main>
    )
}; 
 
export default Main 
