import userRepo from "./user.repo.js";
import { USER_RESPONSE } from "./user.responses.js";
import { User } from "./user.schema.js";


const findUser = async (user: Partial<User>) => {
    try {
        const userRecord = await userRepo.findUser(user);
        if (!userRecord) throw USER_RESPONSE.USER_NOT_FOUND

        return userRecord;
    } catch (e: unknown) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }

        throw USER_RESPONSE.SOMETHING_WENT_WRONG;
    }
}

const createUser = async (user: User) => {
    try {
        console.log(user);
        const didCreate = await userRepo.createUser(user);
        if (!didCreate) throw USER_RESPONSE.SOMETHING_WENT_WRONG;

        return USER_RESPONSE.USER_CREATED;
    } catch (e: unknown) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }

        throw USER_RESPONSE.SOMETHING_WENT_WRONG;
    }
}

export default {
    findUser,
    createUser
}