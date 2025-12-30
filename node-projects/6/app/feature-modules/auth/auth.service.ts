import userService from "../user/user.service.js";
import { User } from "../user/user.types.js";
import { Credentials } from "./auth.types.js";


const login = async (credentials: Credentials) => {
    try {
        const user = await userService.findUser(credentials);
        return user;
    } catch(e) {
        throw e;
    }
}

const register = async (user: User) => {
    try {
        const didCreate = await userService.createUser(user);
        return didCreate;
    } catch(e) {
        throw e;
    }
}


export default {
    login,
    register
}