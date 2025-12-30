import userRepo from "./user.repo.js";
import { UserResponses } from "./user.responses.js";
import { User } from "./user.types.js";


const findUser = async (user: Partial<User>) => {
    try {
        const userRecord = await userRepo.findOne(user);

        if (!userRecord) throw UserResponses.USER_NOT_FOUND;

        return userRecord;
    } catch (e) {
        throw e;
    }
}

const createUser = async (user: User) => {
    try {
        await userRepo.createUser(user)
        return UserResponses.USER_CREATED
    } catch (e) {
        throw UserResponses.USER_NOT_CREATED
    }
}

export default {
    findUser,
    createUser
}