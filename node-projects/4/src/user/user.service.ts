import userRepo from "./user.repo.js";
import { USER_RESPONSE } from "./user.responses.js";
import { User } from "./user.types.js";

const getUsers = () => userRepo.getAllUsers();

const createUser = (user: User) => {
    userRepo.createUser(user);
    return USER_RESPONSE.USER_CREATED_SUCCESSFULLY;
}

const replaceUser = (user: User & { prev_id: number }) => {
    const { prev_id, ...updatedUser} = user;
    const didReplace = userRepo.replaceUser(updatedUser, prev_id);

    if(!didReplace) throw USER_RESPONSE.USER_NOT_FOUND;
    
    return USER_RESPONSE.USER_REPLACED;
}

const updateUser = (user: User) => {
    const didUpdate = userRepo.updateUser(user);

    if(!didUpdate) throw USER_RESPONSE.USER_NOT_FOUND;

    return USER_RESPONSE.USER_UPDATED;
}

const deleteUser = (id: string) => {
    const didDelete = userRepo.deleteUser(id);

    if(!didDelete) throw USER_RESPONSE.USER_NOT_FOUND;

    return USER_RESPONSE.USER_DELETED;
}

export default {
    getUsers,
    createUser,
    replaceUser,
    updateUser,
    deleteUser
}