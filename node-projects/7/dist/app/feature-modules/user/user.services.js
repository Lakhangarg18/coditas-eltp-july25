import userRepo from "./user.repo.js";
import { USER_RESPONSE } from "./user.responses.js";
const findUser = async (user) => {
    try {
        const userRecord = await userRepo.findUser(user);
        if (!userRecord)
            throw USER_RESPONSE.USER_NOT_FOUND;
        return userRecord;
    }
    catch (e) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }
        throw USER_RESPONSE.SOMETHING_WENT_WRONG;
    }
};
const createUser = async (user) => {
    try {
        const didCreate = await userRepo.createUser(user);
        if (!didCreate)
            throw USER_RESPONSE.SOMETHING_WENT_WRONG;
        return USER_RESPONSE.USER_CREATED;
    }
    catch (e) {
        if (typeof e === 'object' && e !== null && 'message' in e) {
            throw e;
        }
        throw USER_RESPONSE.SOMETHING_WENT_WRONG;
    }
};
export default {
    findUser,
    createUser
};
