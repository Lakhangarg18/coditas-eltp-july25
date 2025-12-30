import jwt from "jsonwebtoken";
import userService from "../user/user.services.js";
import { User } from "../user/user.schema.js";
import { AUTH_RESPONSE } from "./auth.responses.js";
import { Credentials } from "./auth.types.js"
import { hash, compare } from "bcryptjs";

const { sign } = jwt;

const login = async (credentials: Credentials) => {
    try {
        const { password, ...rest } = await userService.findUser({ email: credentials.email });
        const didPasswordMatch = await compare(credentials.password, password);

        const token = sign({ id: rest.id }, process.env.JWT_SECRET);

        if (didPasswordMatch) return { token };

        throw AUTH_RESPONSE.INVALID_CREDENTIALS;
    } catch (e: unknown) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }

        throw AUTH_RESPONSE.SOMETHING_WENT_WRONG;
    }
}

const register = async (user: User) => {
    try {
        user.password = await hash(user.password, 7);
        return await userService.createUser(user);
    } catch (e: unknown) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }

        throw AUTH_RESPONSE.SOMETHING_WENT_WRONG;
    }
}

export default {
    login,
    register
}