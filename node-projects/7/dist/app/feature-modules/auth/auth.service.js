import userService from "../user/user.services.js";
import { AUTH_RESPONSE } from "./auth.responses.js";
const login = async (credentials) => {
    try {
        const { password, ...rest } = await userService.findUser(credentials);
        return rest;
    }
    catch (e) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }
        throw AUTH_RESPONSE.SOMETHING_WENT_WRONG;
    }
};
const register = async (user) => {
    try {
        return await userService.createUser(user);
    }
    catch (e) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }
        throw AUTH_RESPONSE.SOMETHING_WENT_WRONG;
    }
};
export default {
    login,
    register
};
